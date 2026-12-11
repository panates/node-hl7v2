import {
  Hl7Component,
  type Hl7ComponentParseOptions,
  type Hl7ComponentSerializeOptions,
} from './hl7-component.js';
import type { HL7Field } from './hl7-field.js';
import type { HL7Message } from './hl7-message.js';
import type { HL7Segment } from './hl7-segment.js';
import type { Hl7SubComponent } from './hl7-sub-component.js';

/**
 * One repetition of a field. `K` is the field's component positions (see
 * `HL7Field`).
 */
export class HL7Repetition<K extends number = number> {
  /** The components created so far, by position minus one. */
  declare protected _components: Hl7Component[];
  /** The field the repetition belongs to. */
  readonly field: HL7Field<any>;

  /**
   * Creates an empty repetition. Repetitions are normally created by
   * `HL7Field.repetition()` and `HL7Field.add()`.
   *
   * @param field - The field the repetition belongs to.
   */
  constructor(field: HL7Field<any>) {
    this.field = field;
    this.clear();
  }

  /** The field's message. */
  get message(): HL7Message {
    return this.field.message;
  }

  /** The field's segment. */
  get segment(): HL7Segment {
    return this.field.segment;
  }

  /** The components created so far, by position minus one. */
  get components(): Hl7Component[] | undefined {
    return this._components;
  }

  /** The repetition's index in the field, from 0. */
  get index(): number {
    return this.field.repetitions.indexOf(this);
  }

  /** Removes every component. */
  clear() {
    this._components = [];
  }

  /** Whether every component is empty. */
  isEmpty(): boolean {
    for (const component of this._components) {
      if (!component.isEmpty()) return false;
    }
    return true;
  }

  /**
   * Returns the component at a position, creating it when needed. A position
   * the data type does not define is read as `ST`, except position 1 of a
   * primitive field, which takes the field's own definition.
   *
   * @param position - The component position, from 1. Default 1.
   * @returns The component.
   * @throws `Error` for a position below 1.
   */
  component(position: K = 1 as K): Hl7Component {
    if (position < 1) throw new Error('Invalid component position');
    let component = this._components[position - 1];
    if (!component) {
      let fDef = this.field.typeDef.fields?.[String(position)];
      if (!fDef) {
        if (position === 1) fDef = this.field.definition;
        else
          fDef = {
            type: 'ST',
          };
      }
      component = new Hl7Component(this, position, fDef);
      this._components[position - 1] = component;
    }
    return component;
  }

  /**
   * Returns a sub-component of a component (see `Hl7Component.subcomp()`).
   *
   * @param componentPos - The component position, from 1.
   * @param subComponentPos - The sub-component position, from 1.
   * @returns The sub-component.
   * @throws `Error` for a position the component cannot have.
   */
  subComponent(componentPos: K, subComponentPos: number): Hl7SubComponent {
    return this.comp(componentPos).subcomp(subComponentPos);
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
   * Returns the value of a component or sub-component as a `Date`, for a DT,
   * DTM or TS value (see `parseHL7DateTime()`): read in its offset, or as
   * local time without one.
   *
   * @param component - The component position, from 1. Default 1.
   * @param subComponent - The sub-component position, from 1.
   * @returns The date, or `undefined` when the value is empty.
   * @throws `TypeError` for a value that is not a valid HL7 date/time.
   */
  getDate(component?: K, subComponent?: number): Date | undefined {
    return this._components[(component || 1) - 1]?.getDate(subComponent);
  }

  /**
   * Returns the value of a component, or of one of its sub-components.
   *
   * @param component - The component position, from 1. Default 1.
   * @param subComponent - The sub-component position, from 1.
   * @returns The value, or `undefined` when there is none.
   *
   * @example
   * ```ts
   * const ids = pid.field(PIDSegment.PatientIdentifierList);
   * ids.rep(1).getValue(1); // ID number of the second identifier
   * ```
   */
  getValue(component?: K, subComponent?: number): any {
    return this._components[(component || 1) - 1]?.getValue(subComponent);
  }

  /**
   * Sets the value of a component, or of one of its sub-components, creating
   * them when needed (see `HL7Field.setValue()`).
   *
   * @param value - The value.
   * @param component - The component position, from 1. Default 1.
   * @param subComponent - The sub-component position, from 1.
   * @returns The repetition, for chaining.
   *
   * @example
   * ```ts
   * pid.field(PIDSegment.PatientIdentifierList).rep(1).setValue('67890', 1).setValue('PI', 5);
   * ```
   */
  setValue(value: any, component?: K, subComponent?: number): this {
    this.comp(component ?? (1 as K)).setValue(value, subComponent);
    return this;
  }

  /**
   * Replaces the repetition's content with HL7 text, split at the component
   * separator.
   *
   * @param value - The repetition as HL7 text.
   * @param options - Parse options.
   * @throws `HL7Error` with code 102, with `options.strict`, for a value its
   *   data type cannot read.
   */
  fromHL7String(value: string, options?: HL7RepetitionParseOptions) {
    this._components = [];
    const items = value.split(this.field.message.componentSeparator);
    for (const s of items) {
      this.comp((this._components.length + 1) as K).fromHL7String(s, options);
    }
  }

  /**
   * Serializes the repetition: the components joined with the component
   * separator, without trailing empty ones.
   *
   * @param options - Hooks that replace the text of a part.
   * @returns The repetition as HL7 text.
   */
  toHL7String(options?: HL7RepetitionSerializeOptions) {
    const { componentSeparator } = this.segment.message;
    let str = this._components
      .map(component => component.toHL7String(options))
      .join(componentSeparator);
    while (str.endsWith(componentSeparator))
      str = str.substring(0, str.length - 1);
    return str;
  }

  /** Returns the repetition as HL7 text (see `toHL7String()`). */
  [Symbol.toStringTag]() {
    return this.toHL7String();
  }
}

/** Options of `HL7Repetition.fromHL7String()`. */
export interface HL7RepetitionParseOptions extends Hl7ComponentParseOptions {}

/** Options of `HL7Repetition.toHL7String()`. A repetition has no hook of its own. */
export interface HL7RepetitionSerializeOptions extends Hl7ComponentSerializeOptions {}
