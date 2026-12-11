import type {
  HL7DataTypeDefinition,
  HL7FieldDefinition,
} from 'hl7v2-dictionary';
import type { Hl7Component } from './hl7-component.js';
import type { HL7Message } from './hl7-message.js';
import {
  HL7Repetition,
  type HL7RepetitionParseOptions,
  type HL7RepetitionSerializeOptions,
} from './hl7-repetition.js';
import type { HL7Segment } from './hl7-segment.js';
import type { Hl7SubComponent } from './hl7-sub-component.js';

/**
 * A field of a segment: one or more repetitions. Methods without a repetition
 * argument act on the first repetition.
 *
 * `K` is the component positions `comp()`, `getValue()`, `setValue()` and
 * `getDate()` take: any number, or, for a field of a message whose version the
 * compiler knows, those of the field's data type in that version (a
 * primitive's only position is 1).
 */
export class HL7Field<K extends number = number> {
  /** The repetitions; `repetitions` returns this array. */
  declare protected _repetitions: HL7Repetition<K>[];
  /** The field's definition; `definition` returns it. */
  declare protected _definition: HL7FieldDefinition;
  /** The definition of the field's data type; `typeDef` returns it. */
  declare protected _typeDef: HL7DataTypeDefinition;
  /** The segment the field belongs to. */
  readonly segment: HL7Segment;
  /** The field's position in the segment, from 1. */
  readonly position: number;

  /**
   * Creates an empty field. Fields are normally created by
   * `HL7Segment.field()`.
   *
   * @param segment - The segment the field belongs to.
   * @param position - The field's position, from 1.
   * @param def - The field's definition.
   * @throws `Error` when the message's dictionary has no data type `def.type`.
   */
  constructor(segment: HL7Segment, position: number, def: HL7FieldDefinition) {
    this.segment = segment;
    this.position = position;
    this._definition = def;
    this._typeDef = this.message.dictionary.types[this._definition.type];
    if (!this._typeDef)
      throw new Error(`Unknown data type: ${this._definition.type}`);
    this.clear();
  }

  /** The segment's message. */
  get message(): HL7Message {
    return this.segment.message;
  }

  /** The field's definition: data type, optionality, repetitions, length, table. */
  get definition(): HL7FieldDefinition {
    return this._definition;
  }

  /** The definition of the field's data type. */
  get typeDef(): HL7DataTypeDefinition {
    return this._typeDef;
  }

  /** Whether the field's data type has no components. */
  get isPrimitive(): boolean {
    return !this.typeDef.fields;
  }

  /** The repetitions. */
  get repetitions(): HL7Repetition<K>[] {
    return this._repetitions;
  }

  /**
   * Adds an empty repetition at the end.
   *
   * @returns The new repetition.
   */
  add(): HL7Repetition<K> {
    const rep = new HL7Repetition(this) as HL7Repetition<K>;
    this._repetitions.push(rep);
    return rep;
  }

  /** Removes every repetition. */
  clear() {
    this._repetitions = [];
  }

  /** Whether every repetition is empty. */
  isEmpty(): boolean {
    for (const rep of this._repetitions) {
      if (!rep.isEmpty()) return false;
    }
    return true;
  }

  /**
   * Returns the repetition at an index, adding empty repetitions up to it
   * when needed.
   *
   * @param repetitionIndex - The index, from 0. Default 0.
   * @returns The repetition.
   *
   * @example
   * ```ts
   * pid.field(PIDSegment.PatientIdentifierList).repetition(1).setValue('67890', 1);
   * ```
   */
  repetition(repetitionIndex: number = 0): HL7Repetition<K> {
    while (repetitionIndex >= this._repetitions.length) this.add();
    return this._repetitions[repetitionIndex]!;
  }

  /**
   * Returns a component of the first repetition, creating both when needed.
   *
   * @param position - The component position, from 1.
   * @returns The component.
   */
  component(position: K): Hl7Component {
    return this.repetition(0).comp(position);
  }

  /**
   * Returns a sub-component of a component of the first repetition. A
   * primitive component has only sub-component 1, its value (see
   * `Hl7Component.subcomp()`).
   *
   * @param componentPos - The component position, from 1.
   * @param subComponentPos - The sub-component position, from 1.
   * @returns The sub-component.
   * @throws `Error` for a position the component cannot have.
   */
  subComponent(componentPos: K, subComponentPos: number): Hl7SubComponent {
    return this.repetition(0).comp(componentPos).subcomp(subComponentPos);
  }

  /**
   * Alias of `repetition()`.
   *
   * @param repetitionIndex - The index, from 0. Default 0.
   */
  rep(repetitionIndex: number = 0): HL7Repetition<K> {
    return this.repetition(repetitionIndex);
  }

  /**
   * Alias of `component()`.
   *
   * @param position - The component position, from 1.
   */
  comp(position: K): Hl7Component {
    return this.component(position);
  }

  /**
   * Alias of `subComponent()`.
   *
   * @param componentPos - The component position, from 1.
   * @param subComponentPos - The sub-component position, from 1.
   */
  subcomp(componentPos: K, subComponentPos: number): Hl7SubComponent {
    return this.subComponent(componentPos, subComponentPos);
  }

  /**
   * Returns the value of a component or sub-component of the first repetition
   * as a `Date`, for a DT, DTM or TS value (see `parseHL7DateTime()`): read in
   * its offset, or as local time without one.
   *
   * @param component - The component position, from 1. Default 1.
   * @param subComponent - The sub-component position, from 1.
   * @returns The date, or `undefined` when the value is empty.
   * @throws `TypeError` for a value that is not a valid HL7 date/time.
   */
  getDate(component?: K, subComponent?: number): Date | undefined {
    return this._repetitions[0]?.getDate(component, subComponent);
  }

  /**
   * Returns the value of a component, or of one of its sub-components, in the
   * first repetition. Values are decoded by their data type: an `NM` or `SI`
   * value is a number, a date/time is kept as its HL7 text.
   *
   * @param component - The component position, from 1. Default 1.
   * @param subComponent - The sub-component position, from 1.
   * @returns The value, or `undefined` when there is none.
   *
   * @example
   * ```ts
   * const name = pid.field(PIDSegment.PatientName);
   * name.getValue(); // family name: component 1, its first sub-component
   * name.getValue(2); // given name
   * ```
   */
  getValue(component?: K, subComponent?: number): any {
    return this._repetitions[0]?.getValue(component, subComponent);
  }

  /**
   * Sets the value of a component, or of one of its sub-components, in the
   * first repetition, creating them when needed. The value is a value, not
   * HL7 text: delimiters in it are escaped when written (`setValue('DOE^JOHN')`
   * writes `DOE\S\JOHN`). `null` writes HL7's null (`""`); a `Date` is
   * written in the data type's format.
   *
   * @param value - The value.
   * @param component - The component position, from 1. Default 1.
   * @param subComponent - The sub-component position, from 1.
   * @returns The first repetition.
   *
   * @example
   * ```ts
   * const name = pid.field(PIDSegment.PatientName);
   * name.setValue('DOE', 1);
   * name.setValue('JOHN', 2);
   * ```
   */
  setValue(value: any, component?: K, subComponent?: number): any {
    return this.repetition(0).setValue(value, component, subComponent);
  }

  /**
   * Replaces the field's content with HL7 text, split at the message's
   * repetition separator.
   *
   * @param value - The field as HL7 text.
   * @param options - Parse options.
   * @throws `HL7Error` with code 102, with `options.strict`, for a value its
   *   data type cannot read.
   */
  fromHL7String(value: string, options?: Hl7FieldParseOptions) {
    const components = value.split(this.message.repetitionSeparator);
    this._repetitions = [];
    for (const cmp of components) {
      this.add().fromHL7String(cmp, options);
    }
  }

  /**
   * Serializes the field: the repetitions joined with the repetition
   * separator, without trailing empty ones.
   *
   * @param options - Hooks that replace the text of a part.
   * @returns The field as HL7 text. When `options.serializeField` is given,
   *   its result.
   */
  toHL7String(options?: Hl7FieldSerializeOptions) {
    if (!this._repetitions.length) return '';
    const { repetitionSeparator } = this.segment.message;
    let str = this._repetitions
      .map(component => component.toHL7String(options))
      .join(repetitionSeparator);
    while (str.endsWith(repetitionSeparator))
      str = str.substring(0, str.length - 1);
    if (options?.serializeField) {
      return options.serializeField(this, str, options) || '';
    }
    return str;
  }

  /** Returns the field as HL7 text (see `toHL7String()`). */
  [Symbol.toStringTag]() {
    return this.toHL7String();
  }
}

/** Options of `HL7Field.fromHL7String()`. */
export interface Hl7FieldParseOptions extends HL7RepetitionParseOptions {}

/** Options of `HL7Field.toHL7String()`. */
export interface Hl7FieldSerializeOptions extends HL7RepetitionSerializeOptions {
  /**
   * Replaces a field's text. Called with the field and the text it serializes
   * to; returns the text to write.
   */
  serializeField?: (
    field: HL7Field,
    serializedString: string,
    options?: Hl7FieldSerializeOptions,
  ) => string;
}
