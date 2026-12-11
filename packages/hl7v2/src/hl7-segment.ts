import type {
  HL7FieldDefinition,
  HL7SegmentDefinition,
} from 'hl7v2-dictionary';
import type {
  Hl7FieldParseOptions,
  Hl7FieldSerializeOptions,
} from './hl7-field.js';
import { HL7Field } from './hl7-field.js';
import type { HL7Message } from './hl7-message.js';
import { assignSegment, segmentToObject } from './hl7-object.js';

/**
 * Whether the segment's first two fields are the delimiters themselves,
 * written right after the segment ID: true for `MSH`, and for the batch
 * headers `FHS` and `BHS`.
 *
 * @param segmentType - The segment ID.
 */
export function isHeaderSegment(segmentType: string): boolean {
  return (
    segmentType === 'MSH' || segmentType === 'FHS' || segmentType === 'BHS'
  );
}

/**
 * A segment of a message. Segments are created with
 * `HL7Message.addSegment()` or by parsing.
 *
 * `P` is the field positions `field()` takes, `O` the object `toObject()`
 * gives and `assign()` takes, and `C` the component positions of each field.
 * They are any number and any object, or, for a segment of a message whose
 * version the compiler knows (`HL7MessageSegment`), what that version defines:
 * `getSegment('DG1')` of a 2.6 message does not take DG1-2, withdrawn in 2.6.
 */
export class HL7Segment<
  P extends number = number,
  O extends object = Record<string, any>,
  C extends { [field: number]: number } = { [field: number]: number },
> {
  /** The fields created so far, by position minus one; `fields` returns it. */
  declare protected _fields: HL7Field[];
  /** The segment's definition; `definition` returns it. */
  declare protected _definition: HL7SegmentDefinition;
  /** The message the segment belongs to. */
  message: HL7Message<any>;
  /** The segment ID: `'PID'`, `'ZPI'`. */
  segmentType: string = '';

  /**
   * Creates a segment for the message, with the definition its dictionary has
   * for `segmentType` (none for an unknown type). The segment is not added to
   * the message's `segments`.
   *
   * @param message - The message the segment belongs to.
   * @param segmentType - The segment ID.
   */
  constructor(message: HL7Message<any>, segmentType: string) {
    this.message = message;
    this.segmentType = segmentType;
    this._definition = this.message.dictionary.segments[this.segmentType] || {
      fields: {},
    };
    this.clear();
  }

  /**
   * The segment's definition in the message's dictionary; `{ fields: {} }`
   * for an unknown segment.
   */
  get definition(): HL7SegmentDefinition {
    return this._definition;
  }

  /**
   * The fields created so far, by position minus one. Positions not reached
   * are empty slots.
   */
  get fields(): HL7Field[] {
    return this._fields;
  }

  /** The segment's index in `message.segments`; -1 when it is not there. */
  get index(): number {
    return this.message.segments.indexOf(this);
  }

  /**
   * The segment's occurrence among its message's segments of its type, from
   * 1: ERL-2's "segment sequence". A segment not in the message yet (one being
   * parsed) counts as the next one.
   */
  get sequence(): number {
    let n = 0;
    for (const seg of this.message.segments) {
      if (seg.segmentType === this.segmentType) n++;
      if (seg === this) return n;
    }
    return n + 1;
  }

  /** Removes every field. */
  clear() {
    this._fields = [];
  }

  /**
   * Returns the field at a position, creating it when needed. The field takes
   * its definition from the segment's; a position the segment does not define
   * is read as `ST`.
   *
   * @param fieldPos - The field position, from 1.
   * @returns The field.
   * @throws `Error` for a position below 1.
   *
   * @example
   * ```ts
   * const name = pid.field(PIDSegment.PatientName);
   * name.getValue(1); // family name
   * ```
   */
  field<F extends P>(fieldPos: F): HL7Field<C[F] & number> {
    if (fieldPos < 1) throw new Error('Invalid field position');
    let field = this._fields[fieldPos - 1];
    if (!field) {
      const fDef = this.definition.fields[String(fieldPos)] || {
        type: 'ST',
      };
      field = new HL7Field(this, fieldPos, fDef || { type: 'ST' });
      this._fields[fieldPos - 1] = field;
    }
    return field as HL7Field<C[F] & number>;
  }

  /**
   * Replaces the field at a position with a new, empty one of the given
   * definition. Use it to read a Z segment's field as a data type other than
   * `ST`.
   *
   * @param position - The field position, from 1.
   * @param def - The field's definition; type `ST` when `def.type` is empty.
   * @returns The new field.
   * @throws `Error` for a position below 1.
   */
  defineField(position: number, def: HL7FieldDefinition): HL7Field {
    if (position < 1) throw new Error(`Invalid field position (${position})`);
    def.type = def.type || 'ST';
    return (this._fields[position - 1] = new HL7Field(this, position, def));
  }

  /**
   * Serializes the segment: the segment ID and its fields joined with the
   * field separator, without trailing empty fields. For MSH, FHS and BHS the
   * encoding characters (and the truncation character, when set) are written
   * after the segment ID, as field 2.
   *
   * @param options - Hooks that replace the text of a part.
   * @returns The segment as HL7 text. When `options.serializeSegment` is
   *   given, its result.
   */
  toHL7String(options?: Hl7SegmentSerializeOptions) {
    const { fieldSeparator } = this.message;
    let out = this.segmentType + fieldSeparator;
    if (isHeaderSegment(this.segmentType)) {
      out +=
        this.message.componentSeparator +
        this.message.repetitionSeparator +
        this.message.escapeCharacter +
        this.message.subComponentSeparator +
        (this.message.truncationCharacter || '') +
        fieldSeparator;
    }
    const serializeFields = this._fields.map(field =>
      field.toHL7String(options),
    );
    if (isHeaderSegment(this.segmentType)) {
      serializeFields.shift();
      serializeFields.shift();
    }
    out += serializeFields.join(fieldSeparator);
    while (out.endsWith(fieldSeparator)) out = out.substring(0, out.length - 1);
    if (options?.serializeSegment) {
      return options.serializeSegment(this, out, options) || '';
    }
    return out;
  }

  /**
   * Returns the segment as a plain object keyed by the field enum's member
   * names (`PIDSegment.PatientName` gives `PatientName`), typed by the
   * segment's interface (`PIDObject`). See `segmentToObject()` for the rules.
   *
   * @returns The segment as an object.
   *
   * @example
   * ```ts
   * const pid = msg.getSegment('PID')!.toObject();
   * pid.PatientName?.[0]?.GivenName;
   * ```
   */
  toObject<T extends object = O>(): T {
    return segmentToObject(this) as T;
  }

  /**
   * Sets fields from an object shaped as `toObject()` makes it. A field given
   * is replaced; a field not given is kept; `null` writes HL7's null (`""`);
   * `undefined` clears the field. MSH-1 and MSH-2 are skipped. See
   * `assignSegment()`.
   *
   * @param object - The fields to set, by enum member name or field number.
   * @returns The segment, for chaining.
   * @throws `Error` for a key that is neither an enum member name nor a
   *   positive integer.
   *
   * @example
   * ```ts
   * msg.getSegment('PID')!.assign({
   *   PatientName: [{ FamilyName: { Surname: 'ROE' }, GivenName: 'ANN' }],
   *   AdministrativeSex: 'F',
   * });
   * ```
   */
  assign<T extends object = O>(object: NoInfer<T>): this {
    assignSegment(this, object as Record<string, any>);
    return this;
  }

  /**
   * Parses one segment line with the message's delimiters. The segment is not
   * added to the message. For MSH, FHS and BHS, field 1 is the field separator
   * and field 2 the encoding characters, kept as text.
   *
   * @param message - The message whose delimiters and dictionary are used.
   * @param input - The segment line, without its CR.
   * @param options - Parse options.
   * @returns The segment.
   * @throws `HL7Error` with code 102, with `options.strict`, for a value its
   *   data type cannot read.
   */
  static parse(
    message: HL7Message<any>,
    input: string,
    options?: Hl7SegmentParseOptions,
  ): HL7Segment {
    const fields = input.split(message.fieldSeparator);
    const segment = new HL7Segment(message, fields[0]);
    if (isHeaderSegment(segment.segmentType)) {
      fields[0] = message.fieldSeparator;
    } else fields.shift();
    for (let i = 0; i < fields.length; i++) {
      /* MSH-2 is the encoding characters themselves, not data to split */
      if (i === 1 && isHeaderSegment(segment.segmentType)) {
        segment.field(2).setValue(fields[1]);
        continue;
      }
      segment.field(i + 1).fromHL7String(fields[i], options);
    }
    return segment;
  }
}

/** Options of `HL7Segment.parse()`. */
export interface Hl7SegmentParseOptions extends Hl7FieldParseOptions {}

/** Options of `HL7Segment.toHL7String()`. */
export interface Hl7SegmentSerializeOptions extends Hl7FieldSerializeOptions {
  /**
   * Replaces a segment's text. Called by `HL7Segment.toHL7String()` with the
   * segment and its text; returns the text to write.
   */
  serializeSegment?: (
    segment: HL7Segment,
    serializedString: string,
    options?: Hl7FieldSerializeOptions,
  ) => string;
}
