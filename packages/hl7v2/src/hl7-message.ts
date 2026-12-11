import process from 'node:process';
import type {
  AcknowledgmentCode,
  HL7Dictionary,
  HL7SegmentField,
  HL7SegmentObjects,
  HL7TypedVersion,
  HL7VersionFieldComponents,
  HL7VersionMessages,
  HL7VersionSegmentObjects,
  HL7VersionSegments,
} from 'hl7v2-dictionary';
import {
  dictionaries as defaultDictionaries,
  ERLType,
  ERRSegment,
  findNearestHL7Version,
  HL7Version,
  MSASegment,
  MSHSegment,
} from 'hl7v2-dictionary';
import iconv from 'iconv-lite';
import { uid } from 'uid';
import {
  COMPONENT_SEPARATOR,
  CR,
  ESCAPE_CHARACTER,
  FIELD_SEPARATOR,
  FS,
  LF,
  REPETITION_SEPARATOR,
  SUBCOMPONENT_SEPARATOR,
  VT,
} from './constants.js';
import { HL7_ERROR_CODES, HL7Error } from './hl7-error.js';
import { HL7MessageNode } from './hl7-message-node.js';
import { assignMessage, messageToObject } from './hl7-message-object.js';
import { getPathValue, type HL7CheckedPath, setPathValue } from './hl7-path.js';
import type {
  Hl7SegmentParseOptions,
  Hl7SegmentSerializeOptions,
} from './hl7-segment.js';
import { HL7Segment } from './hl7-segment.js';
import { type HL7ValidateOptions, validateMessage } from './hl7-validator.js';
import {
  charsetFromMSH18,
  DEFAULT_HL7_CHARSET,
  detectByteOrderMark,
  encodeHL7String,
  HL7_CHARSET_ENCODINGS,
  resolveHL7Encoding,
} from './utils/hl7-charset.js';
import { hasPlaceholder } from './utils/hl7-structure.js';
import { toDate } from './utils/to-date.js';

/**
 * A segment as an object for a message of version `V`, as
 * `HL7Message.getSegmentObject()` returns it. It is the version's own
 * interface when `V` is a typed version (`HL7TypedVersion`, 2.1 to 2.9), and
 * otherwise the interface uniting every version (`HL7SegmentObjects[K]`, such
 * as `PIDObject`). It is `never` when the version has no such segment.
 */
export type HL7MessageSegmentObject<
  V extends HL7Version,
  K extends keyof HL7SegmentObjects,
> = V extends HL7TypedVersion
  ? K extends keyof HL7VersionSegments[V]
    ? HL7VersionSegments[V][K]
    : never
  : HL7SegmentObjects[K];

/**
 * A message as an object, as `HL7Message.toObject()` returns it and
 * `HL7Message.assign()` takes it: the interface of structure or message type
 * `K` in version `V` (`HL7MessageObject<'2.5', 'ORU_R01'>`), or any object for
 * a version or structure that is not typed.
 */
/* Read by indexed access, not a condition, so a typed message stays
 * assignable to an untyped one. */
export type HL7MessageObject<
  V extends HL7Version,
  K extends string,
> = HL7VersionMessages[V][K];

/**
 * The segment type `HL7Message.addSegment()`, `getSegment()`,
 * `getSegmentFromLast()` and `header` return. For a message of a known
 * version, `field()` takes only the fields the version defines for `S`,
 * components are checked against their data types, and `toObject()` and
 * `assign()` use the version's segment object. Otherwise any number and any
 * object are accepted.
 *
 * @example
 * ```ts
 * const dg1 = new HL7Message('2.6').addSegment('DG1');
 * dg1.field(DG1Segment.DiagnosisCodeDG1); // fine
 * // dg1.field(2); compile error: DG1-2 is withdrawn in 2.6
 * ```
 */
export type HL7MessageSegment<
  V extends HL7Version,
  S extends string,
> = HL7Segment<
  HL7SegmentField<V, S> & number,
  HL7VersionSegmentObjects[V][S],
  HL7VersionFieldComponents[V][S]
>;

/**
 * An HL7 v2 message: an ordered list of segments, the delimiters it is written
 * with, and the dictionary of its version.
 *
 * `V` is the message's version when the compiler knows it: `new HL7Message('2.5')`,
 * `HL7Message.parse(text, { version: '2.5' })`, `msg.asVersion('2.5')`. It
 * types segments, segment objects, message objects and paths by that version's
 * definitions. Without it (`HL7Version`), any field, component and path is
 * accepted, and objects are typed as the union of every version.
 *
 * @example
 * ```ts
 * import { HL7Message } from 'hl7v2';
 *
 * const msg = new HL7Message('2.5');
 * msg.toHL7String();
 * // "MSH|^~\&|||||20250102060405.123+0300|||a37f27c6|P|2.5||||||UNICODE UTF-8\r"
 * ```
 */
export class HL7Message<V extends HL7Version = HL7Version> {
  private readonly _dictionaries: Record<string, HL7Dictionary>;
  /** The segments, in order; `segments` returns this array. */
  declare protected _segments: HL7Segment[];
  /** The dictionary the message is read with; `dictionary` returns it. */
  declare protected _dictionary: HL7Dictionary;
  /** The message's version; `version` returns it. */
  protected _version: HL7Version;
  /** The field separator, MSH-1. Default `|`. */
  fieldSeparator: string = FIELD_SEPARATOR;
  /** The component separator, the first character of MSH-2. Default `^`. */
  componentSeparator: string = COMPONENT_SEPARATOR;
  /** The sub-component separator, the fourth character of MSH-2. Default `&`. */
  subComponentSeparator: string = SUBCOMPONENT_SEPARATOR;
  /** The repetition separator, the second character of MSH-2. Default `~`. */
  repetitionSeparator: string = REPETITION_SEPARATOR;
  /** The escape character, the third character of MSH-2. Default a backslash. */
  escapeCharacter: string = ESCAPE_CHARACTER;
  /**
   * The truncation character, the fifth encoding character of v2.7 and later
   * (`#`), when the parsed MSH-2 declares one. It is written back after the
   * other four.
   */
  truncationCharacter?: string;

  /**
   * Creates a message with only an MSH segment, filled as `clear()` fills it.
   * The message is read with the dictionary of its version, or of the nearest
   * version below it (`findNearestHL7Version()`: 2.5.2 is read as 2.5.1).
   *
   * @param version - The message's version. Default `'2.7.1'`.
   * @param dictionaries - Dictionaries by version. They replace the default
   *   dictionaries of `hl7v2-dictionary` for their versions only; a version
   *   the map does not have takes the default dictionary.
   */
  constructor(
    version: V = HL7Version.v2_7_1 as V,
    dictionaries?: Record<string, HL7Dictionary>,
  ) {
    this._dictionaries = dictionaries || defaultDictionaries;
    this._version = version;
    this.clear(version);
  }

  /**
   * The dictionary the message is read with: that of `version`, or of the
   * nearest version below it.
   */
  get dictionary(): HL7Dictionary {
    return this._dictionary;
  }

  /** All segments, in order. The array itself can be changed. */
  get segments(): HL7Segment[] {
    return this._segments;
  }

  /** The MSH segment. */
  get header(): HL7MessageSegment<V, 'MSH'> {
    return this.getSegment('MSH')!;
  }

  /** MSH for the class's own use, its fields by any number */
  protected get _header(): HL7Segment {
    return this.getSegment('MSH') as HL7Segment;
  }

  /**
   * The version the message was created or parsed with: MSH-12 of a parsed
   * message.
   */
  get version(): HL7Version {
    return this._version;
  }

  /**
   * MSH-9.1 and MSH-9.2 joined with `^`, such as `'ORU^R01'`, or `'ACK^'`
   * when MSH-9.2 is empty. MSH-9.3 is not included. An empty string when
   * MSH-9 is empty, as in a new message.
   */
  get messageType(): string {
    const f = this._header.field(MSHSegment.MessageType);
    /* An empty component reads as undefined, an HL7 null ("") as null */
    const type = f.getValue(1) ?? '';
    const event = f.getValue(2) ?? '';
    return type || event ? type + '^' + event : '';
  }

  /**
   * The character set the message is encoded with: the first component of the
   * first non-empty repetition of MSH-18. A new message of 2.3 or later has
   * `UNICODE UTF-8` (`DEFAULT_HL7_CHARSET`). A message of 2.1 or 2.2, which
   * have no MSH-18, and a parsed message without MSH-18 have `undefined`.
   */
  get charset(): string | undefined {
    const field = this._header?.field(MSHSegment.CharacterSet);
    if (!field) return;
    for (const rep of field.repetitions) {
      const value = rep.getValue(1);
      if (value) return String(value);
    }
  }

  /** MSH-10, the message control ID, as HL7 text. */
  get controlId(): string {
    return this._header.field(MSHSegment.MessageControlID).toHL7String();
  }

  /**
   * Removes every segment and resets the delimiters to their defaults, then
   * adds an MSH. The MSH gets MSH-1 and MSH-2 (the delimiters), MSH-7 (the
   * current date and time), MSH-10 (a random 8-character ID), MSH-11 (`P`),
   * MSH-12 (the version) and, when the version's MSH defines it (2.3 and
   * later), MSH-18 (`UNICODE UTF-8`).
   *
   * @param version - The version to change the message to, with its
   *   dictionary. Default: the current version.
   */
  clear(version?: HL7Version) {
    this._clear(version);
    const msh: HL7Segment = this.addSegment('MSH');
    /* MSH-1 and MSH-2 read as the delimiters */
    msh.field(MSHSegment.FieldSeparator).setValue(this.fieldSeparator);
    msh
      .field(MSHSegment.EncodingCharacters)
      .setValue(
        this.componentSeparator +
          this.repetitionSeparator +
          this.escapeCharacter +
          this.subComponentSeparator,
      );
    msh.field(MSHSegment.DateTimeOfMessage).setValue(new Date());
    msh.field(MSHSegment.MessageControlID).setValue(uid(8));
    /* Required; production */
    msh.field(MSHSegment.ProcessingID).setValue('P');
    msh.field(MSHSegment.VersionID).setValue(version);
    /* MSH-18 came in 2.3: 2.1 and 2.2 have no character set field */
    if (msh.definition.fields[MSHSegment.CharacterSet]) {
      msh.field(MSHSegment.CharacterSet).setValue(DEFAULT_HL7_CHARSET);
    }
  }

  /**
   * Creates a segment and adds it to the message. The segment's definition
   * comes from the message's dictionary; an unknown type (a Z segment) gets no
   * field definitions, and its fields are read as `ST`.
   *
   * @param segmentType - The segment ID, such as `'PID'`.
   * @param index - Where to insert it in `segments`. Default: at the end. An
   *   index not less than the segment count also adds it at the end.
   * @returns The new segment.
   *
   * @example
   * ```ts
   * const pid = msg.addSegment('PID');
   * pid.field(PIDSegment.PatientName).setValue('DOE', 1);
   * ```
   */
  addSegment<S extends string>(
    segmentType: S,
    index?: number,
  ): HL7MessageSegment<V, S> {
    const segment = new HL7Segment(this, segmentType) as HL7MessageSegment<
      V,
      S
    >;
    if (index !== undefined && index < this.segments.length) {
      this.segments.splice(index, 0, segment);
    } else {
      this.segments.push(segment);
    }
    return segment;
  }

  /**
   * Returns a segment of the given type.
   *
   * @param segmentType - The segment ID.
   * @param indexOrAfter - Without it, the first segment of the type is
   *   returned. With a number, the one at that index among the segments of the
   *   type (from 0). With a segment, the next one of the type after it.
   * @returns The segment, or `undefined` when there is none.
   *
   * @example
   * ```ts
   * const firstObx = msg.getSegment('OBX');
   * const secondObx = msg.getSegment('OBX', 1);
   * const nextObx = msg.getSegment('OBX', firstObx);
   * ```
   */
  getSegment<S extends string>(
    segmentType: S,
    indexOrAfter?: number | HL7Segment,
  ): HL7MessageSegment<V, S> | undefined {
    let k = 0;
    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      if (seg instanceof HL7Segment && seg.segmentType === segmentType) {
        if (!indexOrAfter) return seg as HL7MessageSegment<V, S>;
        if (typeof indexOrAfter === 'number') {
          if (indexOrAfter === k++) return seg as HL7MessageSegment<V, S>;
        } else {
          if (indexOrAfter === seg) indexOrAfter = undefined;
        }
      }
    }
  }

  /**
   * As `getSegment()`, searching from the last segment backwards: an index
   * counts from the last one, and a segment given returns the one before it.
   *
   * @param segmentType - The segment ID.
   * @param indexOrAfter - An index from the last segment of the type, or the
   *   segment to search before.
   * @returns The segment, or `undefined` when there is none.
   */
  getSegmentFromLast<S extends string>(
    segmentType: S,
    indexOrAfter?: number | HL7Segment,
  ): HL7MessageSegment<V, S> | undefined {
    let k = 0;
    for (let i = this.segments.length - 1; i >= 0; i--) {
      const seg = this.segments[i];
      if (seg instanceof HL7Segment && seg.segmentType === segmentType) {
        if (!indexOrAfter) return seg as HL7MessageSegment<V, S>;
        if (typeof indexOrAfter === 'number') {
          if (indexOrAfter === k++) return seg as HL7MessageSegment<V, S>;
        } else {
          if (indexOrAfter === seg) indexOrAfter = undefined;
        }
      }
    }
  }

  /**
   * Serializes the message: the segments joined with CR, with a CR after the
   * last. Empty segments are left out.
   *
   * @param options - Hooks that replace the text of a part.
   * @returns The message as HL7 text.
   */
  toHL7String(options?: HL7MessageSerializeOptions) {
    return (
      this.segments
        .map(segment => segment.toHL7String(options))
        .filter(v => v)
        .join(CR) + CR
    );
  }

  /**
   * Serializes the message and encodes it with the character set in MSH-18
   * (`ASCII`, `8859/1`, `8859/9`, `UNICODE UTF-8` and so on), with
   * `encodeHL7String()`. A character the character set cannot represent is
   * transliterated to its closest ASCII form (`Şahin` becomes `Sahin` in
   * `ASCII`) instead of becoming `?`. A character set this library does not
   * know is encoded with `options.defaultCharset`, UTF-8 unless given.
   * `UNICODE UTF-16` is written big-endian after a byte order mark.
   *
   * @param options - Serialize hooks, and the default character set.
   * @returns The encoded message.
   *
   * @example
   * ```ts
   * msg.header.field(MSHSegment.CharacterSet).setValue('ASCII');
   * const buf = msg.toBuffer();
   * ```
   */
  toBuffer(options?: HL7MessageEncodeOptions): Buffer {
    return encodeHL7String(
      this.toHL7String(options),
      this.charset,
      this.fieldSeparator +
        this.componentSeparator +
        this.repetitionSeparator +
        this.escapeCharacter +
        this.subComponentSeparator,
      options?.defaultCharset,
    );
  }

  /**
   * Parses into this message: clears it, sets the delimiters and the version
   * from the input's MSH, and reads the segments. Unlike the static `parse()`,
   * it does not check the version.
   *
   * @param input - The message as a string or a `Buffer`.
   * @param options - Parse options.
   * @throws `HL7Error` with code 100 and `line` 1 when the input does not start
   *   with MSH. With `options.strict`, `HL7Error` with code 102 for a value its
   *   data type cannot read. An error thrown while parsing carries `line`, the
   *   line number of the segment, from 1.
   */
  parse(input: string | Buffer, options?: HL7MessageParseOptions) {
    const raw = HL7Message.parseRaw(input, options?.defaultCharset);
    this._clear(raw.version as HL7Version);
    this.fieldSeparator = raw.fieldSeparator;
    this.componentSeparator = raw.componentSeparator;
    this.repetitionSeparator = raw.repetitionSeparator;
    this.escapeCharacter = raw.escapeCharacter;
    this.subComponentSeparator = raw.subComponentSeparator;
    this.truncationCharacter = raw.truncationCharacter;

    /*
     * CR is the standard segment terminator, and with it an LF is data.
     * A message with no CR at all is taken to be split by LF
     */
    const lines = raw.data.includes(CR)
      ? raw.data.replaceAll(CR + LF, CR).split(CR)
      : raw.data.split(LF);
    const headerItems = raw.header.split(this.fieldSeparator);
    for (const [i, line] of lines.entries()) {
      if (!line) continue;
      try {
        const segment = HL7Segment.parse(this, line, options);
        this._segments.push(segment);
      } catch (e: any) {
        if (!this._header) {
          this.addSegment('MSH');
        }
        this._header
          .field(MSHSegment.SendingApplication)
          .setValue(headerItems[2]);
        this._header.field(MSHSegment.SendingFacility).setValue(headerItems[3]);
        this._header
          .field(MSHSegment.ReceivingApplication)
          .setValue(headerItems[4]);
        this._header
          .field(MSHSegment.ReceivingFacility)
          .setValue(headerItems[5]);
        this._header
          .field(MSHSegment.EncodingCharacters)
          .setValue(raw.encoding);
        this._header
          .field(MSHSegment.MessageControlID)
          .setValue(headerItems[9]);
        this._header.field(MSHSegment.VersionID).setValue(raw.version);
        /* c8 ignore next */
        const e1 = e instanceof HL7Error ? e : new HL7Error(e.message);
        e1.stack = e.stack;
        if (e1.segmentType) {
          const lastSeg = this.getSegmentFromLast(e.segmentType);
          if (lastSeg) e1.segmentSequence = lastSeg.sequence;
        }
        e1.line = i + 1;
        throw e1;
      }
    }
  }

  /**
   * The name of the message structure the message follows: the one MSH-9.3
   * names when the dictionary has it (`ADT^A04^ADT_A01` is an `ADT_A01`).
   * Otherwise MSH-9.1 and MSH-9.2 joined with `_` (`ADT_A04`), when the
   * dictionary has that name. `undefined` when the dictionary has neither.
   */
  get structureName(): string | undefined {
    const messages = this.dictionary.messages || {};
    const declared = this._header.field(MSHSegment.MessageType).getValue(3) as
      string | undefined;
    if (declared && messages[declared]) return declared;
    const name = this.messageType.replace('^', '_');
    return messages[name] ? name : undefined;
  }

  /**
   * Returns the value at a path: `'PID-5-1'`, `'OBX(2)-5'`, `'PID-3(1)-1'`,
   * `'/PATIENT_RESULT/ORDER_OBSERVATION(1)/OBX(0)-5'` (see `HL7Path`). A path
   * that ends at a segment or a field gives its first component's value; one
   * that ends at a component gives its first sub-component's. For a message of
   * a known version, a path that names a field, component or sub-component the
   * version does not define is a compile error.
   *
   * @param path - The path.
   * @returns The value, or `undefined` when the segment, field or repetition
   *   is not there.
   * @throws `Error` when the path is not valid.
   *
   * @example
   * ```ts
   * msg.get('PID-5-1'); // 'DOE'
   * msg.get('PID-3(1)-1'); // ID of PID-3's second repetition
   * msg.get('OBX(1)-5'); // value of the second OBX
   * msg.get('/PATIENT_RESULT/ORDER_OBSERVATION/OBSERVATION(1)/OBX-5');
   * ```
   */
  get<P extends string>(path: HL7CheckedPath<V, P>): any {
    return getPathValue(this, path);
  }

  /**
   * Returns the value at a path (see `get()`) as a `Date`. A `Date` value is
   * returned as it is; a DT, DTM or TS string is parsed with
   * `parseHL7DateTime()`, in its offset, or as local time without one.
   *
   * @param path - The path.
   * @returns The date, or `undefined` when the value is empty.
   * @throws `TypeError` when the value is not a valid HL7 date/time.
   *
   * @example
   * ```ts
   * msg.getDate('PID-7'); // date of birth
   * ```
   */
  getDate<P extends string>(path: HL7CheckedPath<V, P>): Date | undefined {
    return toDate(getPathValue(this, path));
  }

  /**
   * Returns the segment `getSegment(segmentType, index)` finds, as a plain
   * object (see `HL7Segment.toObject()`). The result is typed by the segment
   * ID, and for a message of a known version by that version's definitions.
   *
   * @param segmentType - The segment ID.
   * @param index - The index among the segments of the type, from 0.
   * @returns The object, or `undefined` when there is no such segment.
   *
   * @example
   * ```ts
   * const pid = msg.getSegmentObject('PID');
   * pid?.PatientName?.[0]?.FamilyName?.Surname;
   * ```
   */
  getSegmentObject<K extends keyof HL7SegmentObjects>(
    segmentType: K,
    index?: number,
  ): HL7MessageSegmentObject<V, K> | undefined {
    return this.getSegment(segmentType, index)?.toObject<
      HL7MessageSegmentObject<V, K> & object
    >();
  }

  /**
   * Returns the message as a plain object, shaped as its structure is:
   * segments by their IDs, groups by their names, and arrays where the
   * structure lets them repeat. Each segment is its `toObject()`.
   *
   * A Z segment is in the object of the group it is in (see
   * `buildStructureTree()`), by its ID, as an array, unless the structure has
   * an `anyZSegment` or `anyHL7Segment` placeholder, which then takes it. Other
   * segments the structure has no place for are kept at the top level by their
   * IDs, as arrays. A message whose structure the dictionary does not know
   * gives its segments by their IDs: MSH as an object, every other segment as
   * an array.
   *
   * `K` is the structure or message type (`'ORU_R01'`, `'ADT_A04'`). For a
   * message of a known version the result is typed by that structure in that
   * version.
   *
   * @returns The message as an object.
   *
   * @example
   * ```ts
   * const oru = HL7Message.parse(text, { version: '2.5' }).toObject<'ORU_R01'>();
   * for (const result of oru.PATIENT_RESULT ?? []) {
   *   for (const order of result.ORDER_OBSERVATION ?? []) {
   *     for (const { OBX } of order.OBSERVATION ?? []) {
   *       console.log(OBX?.ObservationIdentifier?.Text, OBX?.ObservationValue);
   *     }
   *   }
   * }
   * ```
   */
  toObject<K extends string = string>(): HL7MessageObject<V, K> {
    return messageToObject(this) as HL7MessageObject<V, K>;
  }

  /**
   * Sets the message from an object shaped as `toObject()` gives it. MSH is
   * assigned with `HL7Segment.assign()`, so its fields not given are kept.
   * Every other segment is removed, and the object's segments are added in the
   * order the structure has them. The structure is the one MSH-9 names after
   * MSH is assigned.
   *
   * In a group's object, a Z segment key (`Z` and two letters or digits) that
   * the group's definition does not have is written after that group's own
   * segments, where `toObject()` puts it. A top-level key the structure has no
   * place for, and that looks like a segment ID (`[A-Z][A-Z0-9]{2}`), is added
   * at the end as segments of that type.
   *
   * @param object - The message as an object.
   * @returns The message, for chaining.
   *
   * @example
   * ```ts
   * const msg = new HL7Message('2.5');
   * msg.assign<'ADT_A01'>({
   *   MSH: { MessageType: { MessageCode: 'ADT', TriggerEvent: 'A01', MessageStructure: 'ADT_A01' } },
   *   EVN: { RecordedDateTime: { Time: '20250102' } },
   *   PID: { SetID: 1, PatientName: [{ FamilyName: { Surname: 'DOE' }, GivenName: 'JOHN' }] },
   *   PV1: { PatientClass: 'I' },
   * });
   * ```
   */
  assign<K extends string = string>(
    object: NoInfer<HL7MessageObject<V, K>>,
  ): this {
    assignMessage(this, object as Record<string, any>);
    return this;
  }

  /**
   * Whether the message is read with the given version's definitions: true
   * when `findNearestHL7Version()` gives the same dictionary version for both.
   * A `2.5.2` message has version `2.5.1`; a `2.5` message does not.
   *
   * @param version - The version to compare with.
   */
  hasVersion(version: HL7Version): boolean {
    return (
      findNearestHL7Version(this.version) === findNearestHL7Version(version)
    );
  }

  /**
   * Returns the same message, typed as of the given version, so segments,
   * objects and paths are typed by that version's definitions.
   *
   * @param version - The version.
   * @returns This message.
   * @throws `HL7Error` with code 203 when `hasVersion(version)` is false.
   *
   * @example
   * ```ts
   * const msg = HL7Message.parse(text).asVersion('2.5');
   * msg.getSegmentObject('PID')?.PatientName; // typed by 2.5's PID
   * ```
   */
  asVersion<W extends HL7Version>(version: W): HL7Message<W> {
    if (!this.hasVersion(version)) {
      throw new HL7Error(`Message of version ${this.version}, not ${version}`, {
        hl7ErrorCode: 203,
      });
    }
    return this as unknown as HL7Message<W>;
  }

  /**
   * Sets the value at a path (see `get()` and `HL7Path`).
   *
   * A segment the message does not have is added where the message structure
   * puts it: a missing NK1 goes before PV1 in an ADT_A01, and a path through
   * groups can add a group's next repetition, such as
   * `/ORDER_OBSERVATION/OBSERVATION(2)/OBX` after the last observation of that
   * order. Only the next occurrence can be added. A segment the structure does
   * not have (a Z segment, or one of a message whose structure is unknown) is
   * added after the last segment of the node the path reaches: at the end of
   * the message for a path without groups.
   *
   * @param path - The path. It must name a field.
   * @param value - The value to set.
   * @returns The message, for chaining.
   * @throws `Error` when the path is not valid, does not name a field, skips
   *   an occurrence (`OBX(3)` when there are two), or names a segment that,
   *   once added, would not be where the path says.
   *
   * @example
   * ```ts
   * msg.set('PID-5-2', 'JANE').set('NTE-3', 'note');
   * msg.set('/PATIENT_RESULT/ORDER_OBSERVATION/OBSERVATION(2)/OBX-5', '99');
   * ```
   */
  set<P extends string>(path: HL7CheckedPath<V, P>, value: any): this {
    setPathValue(this, path, value);
    return this;
  }

  /**
   * Checks the message against its version's dictionary, with
   * `validateMessage()`. The problems are returned as `HL7Error`s that carry
   * the HL7 error code (table 0357), severity `E` and the location, ready for
   * `createNak()`:
   *
   * - 100 segment sequence error: a required segment or group is missing, or a
   *   segment the structure has no place for. Z segments are let through.
   * - 101 required field missing: a field, or a component of a field that is
   *   there, the version marks required.
   * - 102 data type error: a value its type cannot read, or more repetitions
   *   than the field allows.
   * - 103 table value not found, only with `tables: true`: a code of an `ID`
   *   field that its HL7 table does not have.
   * - 104 value too long: a repetition longer than the field's maximum length.
   *
   * @param options - Which checks to run.
   * @returns The problems found; an empty array when there are none.
   *
   * @example
   * ```ts
   * const errors = msg.validate();
   * if (errors.length) reply = msg.createNak(errors);
   * ```
   */
  validate(options?: HL7ValidateOptions): HL7Error[] {
    return validateMessage(this, options);
  }

  /**
   * Builds the message's structure tree from the dictionary: a root node named
   * after the structure (`structureName`, or MSH-9.1 and MSH-9.2 joined with
   * `_`), holding segments and group nodes in order.
   *
   * Segments are matched in order and greedily, without backtracking. A group
   * repeats while it matches; a choice takes one of its alternatives each time
   * it occurs; the placeholders `anyHL7Segment` and `anyZSegment` match any
   * segment and any Z segment. Z segments are left out of the match, then each
   * is put back after the segment before it, in that segment's group (a Z
   * segment first in the message goes at the end of the root). A structure
   * with an `anyZSegment` or `anyHL7Segment` placeholder matches Z segments in
   * place instead. Other segments left over are added to the root. When the
   * dictionary has no definition for the structure, the root is named
   * `MESSAGE` and holds every segment.
   *
   * @returns The root node.
   *
   * @example
   * ```ts
   * const tree = msg.buildStructureTree();
   * const obx = tree.getNode('PATIENT_RESULT')?.getNode('ORDER_OBSERVATION')
   *   ?.getNode('OBSERVATION', 1)?.getSegment('OBX');
   * ```
   */
  buildStructureTree(): HL7MessageNode {
    const messageType =
      this.structureName ?? this.messageType.replace('^', '_');
    const messageDefinition = this.dictionary.messages?.[messageType];

    if (!messageDefinition?.segments) {
      const result = new HL7MessageNode('MESSAGE');
      result.items.push(...this.segments);
      return result;
    }
    /*
     * Z segments are where they are: matched around, then
     * put back after the segment before them - unless the structure has a
     * place for them (anyZSegment, anyHL7Segment)
     */
    const zAside = !hasPlaceholder(messageDefinition.segments);
    const segs = zAside
      ? this.segments.filter(s => !isZSegment(s))
      : this.segments;

    // Helper function to process a segment definition recursively
    const byIdx = (defs: Record<string, any>) =>
      Object.entries<any>(defs).sort(
        ([, a], [, b]) => (a.idx || 0) - (b.idx || 0),
      );

    /* Matches one item of a structure - a segment, a group or a choice */
    const matchItem = (
      key: string,
      def: any,
      node: HL7MessageNode,
      currentSegmentIndex: { value: number },
    ) => {
      const maxOccurrences = def.max || Number.MAX_SAFE_INTEGER;
      if (def.choice) {
        /* One of the alternatives, each time the choice occurs */
        for (let n = 0; n < maxOccurrences; n++) {
          const before = currentSegmentIndex.value;
          for (const [altKey, alt] of byIdx(def.segments)) {
            matchItem(altKey, alt, node, currentSegmentIndex);
            if (currentSegmentIndex.value > before) break;
          }
          if (currentSegmentIndex.value === before) break;
        }
        return;
      }
      if (def.segments) {
        /* A group, repeated while it matches */
        let occurrenceCount = 0;
        while (
          occurrenceCount < maxOccurrences &&
          currentSegmentIndex.value < segs.length
        ) {
          const groupStartIndex = currentSegmentIndex.value;
          const groupNode = processSegmentDefinition(
            def.segments,
            key,
            currentSegmentIndex,
            def.aliases,
          );
          if (
            currentSegmentIndex.value > groupStartIndex &&
            groupNode.items.length > 0
          ) {
            node.items.push(groupNode);
            occurrenceCount++;
          } else break;
        }
        return;
      }
      /* A segment; a repeated one is keyed PID2, PID3 ... and names its type */
      const segmentType = def.segment || key;
      /* The standard's placeholders: any segment, any Z segment */
      const matches = (type: string) =>
        segmentType === 'anyHL7Segment'
          ? true
          : segmentType === 'anyZSegment'
            ? type.startsWith('Z')
            : type === segmentType;
      let matchedCount = 0;
      while (
        matchedCount < maxOccurrences &&
        currentSegmentIndex.value < segs.length &&
        matches(segs[currentSegmentIndex.value].segmentType)
      ) {
        node.items.push(segs[currentSegmentIndex.value]);
        currentSegmentIndex.value++;
        matchedCount++;
      }
    };

    const processSegmentDefinition = (
      segmentDef: Record<string, any>,
      nodeName: string,
      currentSegmentIndex: { value: number },
      aliases?: string[],
    ): HL7MessageNode => {
      const node = new HL7MessageNode(nodeName, aliases);

      const sortedEntries = byIdx(segmentDef);

      for (const [key, def] of sortedEntries) {
        matchItem(key, def, node, currentSegmentIndex);
      }

      return node;
    };

    const segmentIndexRef = { value: 0 };
    const result = processSegmentDefinition(
      messageDefinition.segments!,
      messageType,
      segmentIndexRef,
    );

    // Add any remaining unmatched segments to the result
    while (segmentIndexRef.value < segs.length) {
      const segment = segs[segmentIndexRef.value];
      result.items.push(segment);
      segmentIndexRef.value++;
    }

    if (zAside) putBackZSegments(result, this.segments);
    return result;
  }

  /**
   * Creates a reply addressed back to this message's sender, with only an MSH.
   * The header is filled from this message's: sending and receiving
   * application and facility swapped; the delimiters, MSH-11 (processing ID),
   * the version and MSH-18 kept; MSH-9 `ACK`, this message's trigger event
   * and, from 2.5, the structure `ACK`; MSH-10 a new ID. `createAck()` and
   * `createNak()` add MSA and ERR to it.
   *
   * @returns The new message.
   */
  protected _createResponse(): HL7Message {
    const out = new HL7Message(this.version, this._dictionaries);
    /* Answered in the delimiters it was sent in (MSH-1, MSH-2) */
    out.fieldSeparator = this.fieldSeparator;
    out.componentSeparator = this.componentSeparator;
    out.repetitionSeparator = this.repetitionSeparator;
    out.escapeCharacter = this.escapeCharacter;
    out.subComponentSeparator = this.subComponentSeparator;
    out.truncationCharacter = this.truncationCharacter;
    const msh = out.header;
    const copy = (to: number, from: number) =>
      msh.field(to).fromHL7String(this._header.field(from).toHL7String());
    copy(MSHSegment.SendingApplication, MSHSegment.ReceivingApplication);
    copy(MSHSegment.SendingFacility, MSHSegment.ReceivingFacility);
    copy(MSHSegment.ReceivingApplication, MSHSegment.SendingApplication);
    copy(MSHSegment.ReceivingFacility, MSHSegment.SendingFacility);
    copy(MSHSegment.ProcessingID, MSHSegment.ProcessingID);
    if (this.charset) copy(MSHSegment.CharacterSet, MSHSegment.CharacterSet);
    msh.field(MSHSegment.MessageType).setValue('ACK');
    msh
      .field(MSHSegment.MessageType)
      .comp(2)
      .setValue(this._header.field(MSHSegment.MessageType).getValue(2));
    /* The message structure, ACK - from 2.5 */
    if (atLeast(this.version, '2.5')) {
      msh.field(MSHSegment.MessageType).comp(3).setValue('ACK');
    }
    msh
      .field(MSHSegment.MessageControlID)
      .setValue(String(Date.now() + uid(5)));
    return out;
  }

  /**
   * Creates an acknowledgment of this message: MSH and MSA. MSA-1 is
   * `ackCode`, MSA-2 this message's MSH-10, and MSA-3 `textMessage` when it is
   * given. The header is filled from this message: sending and receiving
   * application and facility swapped; the delimiters, MSH-11 (processing ID)
   * and the version kept; MSH-18 copied when this message has a character set
   * (otherwise, from 2.3, the ACK's own `UNICODE UTF-8` is kept); MSH-9 is
   * `ACK`, this message's trigger event and, from 2.5, the structure `ACK`;
   * MSH-10 a new ID.
   *
   * @param ackCode - The acknowledgment code. Default `'AA'`.
   * @param textMessage - The text for MSA-3.
   * @returns The acknowledgment, untyped (`HL7Message`).
   *
   * @example
   * ```ts
   * const ack = msg.createAck(); // MSA|AA|<control ID>
   * const ae = msg.createAck('AE', 'Patient not found');
   * ```
   */
  createAck(
    ackCode: AcknowledgmentCode = 'AA',
    textMessage?: string,
  ): HL7Message {
    const out = this._createResponse();

    const msa = out.addSegment('MSA');
    msa.field(MSASegment.AcknowledgmentCode).setValue(ackCode);
    msa
      .field(MSASegment.MessageControlID)
      .setValue(this._header.field(MSHSegment.MessageControlID).getValue());
    if (textMessage) msa.field(MSASegment.TextMessage).setValue(textMessage);
    return out;
  }

  /**
   * Creates a negative acknowledgment of this message, with the same header as
   * `createAck()`, an MSA, and one ERR segment per error (added with
   * `addError()`). MSA-3 is the first error's text.
   *
   * MSA-1 is `AR` (reject) when an error says the message cannot be taken at
   * all, otherwise `AE` (error). An error rejects the message when it is an
   * `HL7Error` with `ackCode: 'AR'`, or one without `ackCode` whose
   * `hl7ErrorCode` is 200 to 203 (unsupported message type, event, processing
   * ID or version). With `kind` `'accept'` the codes are `CR` and `CE`.
   *
   * @param errors - The errors to report.
   * @param kind - `'application'` (the default) for an application
   *   acknowledgment, `'accept'` for an enhanced-mode accept acknowledgment.
   * @returns The negative acknowledgment, untyped (`HL7Message`).
   *
   * @example
   * ```ts
   * const nak = msg.createNak([
   *   new HL7Error('Patient ID missing', { hl7ErrorCode: 101, segmentType: 'PID', fieldPosition: 3 }),
   * ]);
   * // MSA|AE|MSG0001|Patient ID missing
   * // ERR||PID^^3|101^Required field missing^HL70357^^^^^^Patient ID missing|E
   * ```
   */
  createNak(
    errors: (Error | string)[],
    kind: 'application' | 'accept' = 'application',
  ): HL7Message {
    const out = this._createResponse();

    const rejected = errors.some(
      e =>
        e instanceof HL7Error &&
        (e.ackCode === 'AR' ||
          (!e.ackCode &&
            e.hl7ErrorCode !== undefined &&
            e.hl7ErrorCode >= 200 &&
            e.hl7ErrorCode <= 203)),
    );
    const msaSegment = out.addSegment('MSA');
    msaSegment
      .field(MSASegment.AcknowledgmentCode)
      .setValue(
        kind === 'accept' ? (rejected ? 'CR' : 'CE') : rejected ? 'AR' : 'AE',
      );
    msaSegment
      .field(MSASegment.MessageControlID)
      .setValue(this._header.field(MSHSegment.MessageControlID).getValue());
    for (const error of errors) {
      out.addError(error);
    }
    return out;
  }

  /**
   * Adds an ERR segment for the error, laid out as the message's version
   * defines ERR, and adds an MSA when the message has none. MSA-3 is set to
   * the error's text when it is empty. The code is the error's `hl7ErrorCode`,
   * or 207 (application internal error).
   *
   * - From 2.5 (ERR-3 defined): ERR-2 holds the location from the `HL7Error`
   *   (segment ID, segment sequence, field position, repetition counted from 1,
   *   component, sub-component). ERR-3 holds the code, its table 0357 text,
   *   `HL70357`, and the error's text as original text (ERR-3.9). ERR-4 is the
   *   severity (default `E`), ERR-5 `appErrorCode` or the error's `code`
   *   property. When `NODE_ENV` starts with `dev`, ERR-7 (diagnostic
   *   information) holds the stack.
   * - Before 2.5, when ERR-1 is an ELD composite (2.2 to 2.4): ERR-1 holds the
   *   segment ID, sequence, field position, and the coded error (code, table
   *   text or the error's text, `HL70357`, and the error's text as alternate
   *   text).
   * - When ERR-1 is a primitive ID (2.1): ERR-1 holds the code alone.
   *
   * @param error - The error, or its text.
   */
  addError(error: Error | string) {
    /* The layout is read from the dictionary, so fields go by any number */
    let msaSegment: HL7Segment | undefined = this.getSegment('MSA');
    if (!msaSegment) msaSegment = this.addSegment('MSA');
    const text = error instanceof Error ? error.message : String(error);
    /* MSA-3 holds one text: the first error's; each has its ERR */
    const msaText = msaSegment.field(MSASegment.TextMessage);
    if (msaText.isEmpty()) msaText.setValue(text);

    const e = error instanceof HL7Error ? error : undefined;
    const code =
      e?.hl7ErrorCode ||
      (error instanceof Error && (error as any).hl7ErrorCode) ||
      207;
    const errSegment: HL7Segment = this.addSegment('ERR');
    const fields = this.dictionary.segments.ERR?.fields || {};

    if (fields['3']) {
      /* ERR-3 a CWE of table 0357, the error's text its original text */
      const hl7Code = errSegment.field(ERRSegment.HL7ErrorCode);
      hl7Code.setValue(code, 1);
      if (HL7_ERROR_CODES[code]) hl7Code.setValue(HL7_ERROR_CODES[code], 2);
      hl7Code.setValue('HL70357', 3);
      hl7Code.setValue(text, 9);
      errSegment.field(ERRSegment.Severity).setValue(e?.severity || 'E');
      const appCode = e?.appErrorCode ?? (error as any)?.code;
      if (appCode != null) {
        errSegment.field(ERRSegment.ApplicationErrorCode).setValue(appCode);
      }
      if (e) {
        const errLocation = errSegment.field(ERRSegment.ErrorLocation);
        errLocation.comp(ERLType.SegmentID).setValue(e.segmentType);
        errLocation.comp(ERLType.SegmentSequence).setValue(e.segmentSequence);
        errLocation.comp(ERLType.FieldPosition).setValue(e.fieldPosition);
        errLocation.comp(ERLType.ComponentNumber).setValue(e.componentPosition);
        /* ERL-4 counts repetitions from 1 */
        errLocation
          .comp(ERLType.FieldRepetition)
          .setValue(
            e.repetitionIndex != null ? e.repetitionIndex + 1 : undefined,
          );
        errLocation
          .comp(ERLType.SubComponentNumber)
          .setValue(e.subComponentPosition);
        if ((process?.env.NODE_ENV || '').startsWith('dev')) {
          errSegment.field(ERRSegment.DiagnosticInformation).setValue(e.stack);
        }
      }
      return;
    }

    /* Before 2.5: everything in ERR-1 */
    const err1 = errSegment.field(1);
    if (err1.isPrimitive) {
      err1.setValue(code);
      return;
    }
    if (e?.segmentType) err1.comp(1).setValue(e.segmentType);
    if (e?.segmentSequence != null) err1.comp(2).setValue(e.segmentSequence);
    if (e?.fieldPosition != null) err1.comp(3).setValue(e.fieldPosition);
    const codeComponent = err1.comp(4);
    codeComponent.setValue(code, 1);
    codeComponent.setValue(HL7_ERROR_CODES[code] ?? text, 2);
    codeComponent.setValue('HL70357', 3);
    /* The error's text as the code's original text (CWE-9) */
    codeComponent.setValue(text, 5);
  }

  /**
   * Removes every segment and resets the delimiters, without adding an MSH.
   * With `version`, the message changes to that version and its dictionary.
   *
   * @param version - The new version. Default: the current one.
   */
  protected _clear(version?: HL7Version) {
    if (!version) version = this._version || HL7Version.v2_7_1;
    this._version = version;
    const nearestVersion = findNearestHL7Version(version);
    /* Dictionaries given replace the default ones for their versions only */
    this._dictionary =
      this._dictionaries[nearestVersion] ?? defaultDictionaries[nearestVersion];
    this._segments = [];
    this.fieldSeparator = FIELD_SEPARATOR;
    this.componentSeparator = COMPONENT_SEPARATOR;
    this.subComponentSeparator = SUBCOMPONENT_SEPARATOR;
    this.repetitionSeparator = REPETITION_SEPARATOR;
    this.escapeCharacter = ESCAPE_CHARACTER;
    this.truncationCharacter = undefined;
  }

  /**
   * Parses a message from a string or a `Buffer`. A `Buffer` is decoded with
   * the character set MSH-18 names, or with the encoding of a byte order mark.
   * An MLLP start block (VT) is skipped and the data is cut at an end block
   * (FS). Segments end at CR; a message with no CR at all is split at LF. A
   * CR LF pair is read as one CR.
   *
   * With `options.version`, the message must be of that version, as
   * `hasVersion()` decides it, and the result is typed by it.
   *
   * @param input - The message as a string or a `Buffer`.
   * @param options - Parse options, and the version the message must be of.
   * @returns The message.
   * @throws `HL7Error` with code 100 and `line` 1 when the input does not start
   *   with MSH; with code 203 when the message is not of `options.version`;
   *   with code 102 and the location, with `options.strict`, for a value its
   *   data type cannot read (without `strict` the value is kept as text, and
   *   `validate()` reports it). An error thrown while parsing carries `line`,
   *   the line number of the segment, from 1.
   *
   * @example
   * ```ts
   * const msg = HL7Message.parse(text, { version: '2.5' }); // HL7Message<'2.5'>
   * const any = HL7Message.parse(buffer, { defaultCharset: '8859/9' });
   * ```
   */
  static parse<W extends HL7Version = HL7Version>(
    input: string | Buffer,
    options?: HL7MessageParseOptions & { version?: W },
  ): HL7Message<W> {
    const message = new HL7Message<W>(undefined, options?.dictionaries);
    message.parse(input, options);
    if (options?.version) message.asVersion(options.version);
    return message;
  }

  /**
   * Reads a message's MSH line and decodes the input, without parsing the
   * segments. The input is decoded with the encoding of a byte order mark, or
   * of the character set MSH-18 names; one this library does not know is
   * decoded with `defaultCharset`, UTF-8 unless given.
   *
   * @param input - The message as a string or a `Buffer`.
   * @param defaultCharset - The character set to use when MSH-18 is empty or
   *   unknown.
   * @returns `header`, the MSH line; the delimiters (`truncationCharacter`
   *   only when MSH-2 has a fifth character); `encoding`, the iconv-lite
   *   encoding used; `version`, MSH-12; `messageType`, MSH-9 as text; and
   *   `data`, the decoded text without MLLP framing.
   * @throws `HL7Error` with code 100 when the input does not start with MSH.
   */
  static parseRaw(
    input: string | Buffer,
    defaultCharset?: string,
  ): {
    /** The MSH line. */
    header: string;
    /** MSH-1. */
    fieldSeparator: string;
    /** The first character of MSH-2. */
    componentSeparator: string;
    /** The second character of MSH-2. */
    repetitionSeparator: string;
    /** The third character of MSH-2. */
    escapeCharacter: string;
    /** The fourth character of MSH-2. */
    subComponentSeparator: string;
    /** The fifth character of MSH-2, when there is one. */
    truncationCharacter?: string;
    /** The iconv-lite encoding the input was decoded with. */
    encoding: string;
    /** MSH-12. */
    version: HL7Version;
    /** MSH-9 as text. */
    messageType: string;
    /** The decoded text, without MLLP framing. */
    data: string;
  } {
    let headerStr: string;
    /* A byte order mark decides the encoding before MSH-18 can be read */
    let bomEncoding: string | undefined;
    if (Buffer.isBuffer(input)) {
      const bom = detectByteOrderMark(input);
      if (bom) {
        bomEncoding = bom.encoding;
        input =
          bom.encoding === 'utf8'
            ? bom.data
            : iconv.decode(bom.data, bom.encoding);
      }
    }
    if (Buffer.isBuffer(input)) {
      headerStr = input.toString('utf8', 0, headerEnd(input));
    } else if (typeof input === 'string') {
      headerStr = input.substring(0, headerEnd(input));
    } /* c8 ignore else */ else {
      throw new TypeError('You must provide string or Buffer argument');
    }
    if (headerStr.startsWith(VT)) headerStr = headerStr.substring(1);
    if (!headerStr.startsWith('MSH'))
      throw new HL7Error('Message must start with (MSH) segment', {
        line: 1,
        hl7ErrorCode: 100,
      });
    const fieldSeparator = headerStr[3];
    /* Detect version and charset */
    const headerItems = headerStr.split(fieldSeparator);
    const version = headerItems[11];
    const encodingChars = headerItems[1] || '';
    const charset = charsetFromMSH18(
      headerItems[17],
      encodingChars[1],
      encodingChars[0],
    );
    const encoding = bomEncoding || resolveHL7Encoding(charset, defaultCharset);

    let str = Buffer.isBuffer(input) ? iconv.decode(input, encoding) : input;
    if (str.startsWith(VT)) str = str.substring(1);
    const k = str.indexOf(FS);
    if (k >= 0) str = str.substring(0, k);

    return {
      fieldSeparator,
      componentSeparator: headerItems[1][0],
      repetitionSeparator: headerItems[1][1],
      escapeCharacter: headerItems[1][2],
      subComponentSeparator: headerItems[1][3],
      truncationCharacter: headerItems[1][4] || undefined,
      messageType: headerItems[8],
      header: headerStr,
      data: str,
      encoding,
      version: version as HL7Version,
    };
  }

  /**
   * The same object as `HL7_CHARSET_ENCODINGS`.
   *
   * @deprecated Use `HL7_CHARSET_ENCODINGS`.
   */
  static readonly encodingMapping: Record<string, string> =
    HL7_CHARSET_ENCODINGS;
}

/** Options of `HL7Message.parse()` and `HL7BatchFile.parse()`. */
export interface HL7MessageParseOptions extends Hl7SegmentParseOptions {
  /**
   * Dictionaries to read the message with, by version (used by the static
   * `parse()`). They replace the defaults of `hl7v2-dictionary` for their
   * versions only; a version the map does not have takes the default
   * dictionary.
   */
  dictionaries?: Record<string, HL7Dictionary>;
  /**
   * The character set a Buffer is decoded with when MSH-18 is empty or names
   * one this library does not know: an HL7 table 0211 value or an iconv-lite
   * encoding name. Default: UTF-8, which reads ASCII as well.
   */
  defaultCharset?: string;
}

/**
 * Options of `HL7Message.toHL7String()`: hooks that replace the serialized
 * text of a part. Each hook receives the part, the text it serializes to, and
 * the options, and returns the text to write.
 *
 * @example
 * ```ts
 * // Mask patient names
 * msg.toHL7String({
 *   serializeField: (field, text) =>
 *     field.segment.segmentType === 'PID' && field.position === 5 ? 'XXX' : text,
 * });
 * ```
 */
export interface HL7MessageSerializeOptions extends Hl7SegmentSerializeOptions {}

/** Options of `HL7Message.toBuffer()`. */
export interface HL7MessageEncodeOptions extends HL7MessageSerializeOptions {
  /**
   * The character set used when MSH-18 names one this library does not know.
   * Default UTF-8.
   */
  defaultCharset?: string;
}

/**
 * Where the MSH segment ends: at the first CR, or at the first LF in a message
 * with no CR - looking only inside the frame, since the MLLP end block (FS CR)
 * carries a CR of its own
 */
function headerEnd(input: string | Buffer): number {
  let limit = input.indexOf(FS);
  if (limit < 0) limit = input.length;
  const cr = input.indexOf(CR);
  if (cr >= 0 && cr < limit) return cr;
  const lf = input.indexOf(LF);
  if (lf >= 0 && lf < limit) return lf;
  return limit;
}

/** Whether version a is b or later, part by part: 2.10 is after 2.9 */
function atLeast(a: string, b: string): boolean {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] || 0) - (y[i] || 0);
    if (d) return d > 0;
  }
  return true;
}

const isZSegment = (s: HL7Segment) => s.segmentType.startsWith('Z');

/** Puts each Z segment back after the segment before it, in that one's group */
function putBackZSegments(tree: HL7MessageNode, segments: HL7Segment[]) {
  const parents = new Map<HL7Segment, HL7MessageNode>();
  const index = (node: HL7MessageNode) => {
    for (const item of node.items) {
      if (item instanceof HL7MessageNode) index(item);
      else parents.set(item, node);
    }
  };
  index(tree);
  segments.forEach((segment, i) => {
    if (!isZSegment(segment)) return;
    const before = segments[i - 1];
    const node = (before && parents.get(before)) || tree;
    const at = before ? node.items.indexOf(before) + 1 : node.items.length;
    node.items.splice(at, 0, segment);
    parents.set(segment, node);
  });
}
