/* c8 ignore start */

/**
 * A segment definition: its description and its fields. Definitions from the
 * generated data are frozen; change them through `HL7Dictionary.extend()` or
 * `overwriteSegments()`.
 */
export interface HL7SegmentDefinition {
  /** Description of the segment (`'Patient Identification'`) */
  desc?: string;
  /**
   * Fields by position, `'1'` first. A field the version withdrew is absent;
   * the fields after it keep their numbers.
   */
  fields: Record<
    string, // field index
    HL7FieldDefinition
  >;
}

/** A field of a segment, or a component of a composite data type */
export interface HL7FieldDefinition {
  /** Data type name (`'XPN'`, `'ST'`) */
  type: string;
  /** Description of the field (`'Patient Name'`) */
  desc?: string;
  /**
   * Optionality: `'R'` required, `'O'` optional, `'C'` conditional, `'B'` kept
   * for backward compatibility, `'S'`
   */
  opt?: HL7DatatypeOptional;
  /** Repetition: the number of times the field may occur, or `'infinite'` */
  rep?: HL7DatatypeRepetition;
  /** Maximum length */
  len?: number;
  /** Number of the HL7 table the field's codes come from */
  table?: number;
  /** HL7 data element number: PID-5 is item 108 */
  item?: number;
  /** Minimum length */
  minLen?: number;
  /**
   * Conformance length (2.7+): the length a receiver must at least keep. From
   * 2.7 on most string fields have this instead of `len`.
   */
  confLen?: number;
  /**
   * Whether a longer value may be truncated (2.7+): `true` is HL7's `#`,
   * `false` its `=` (never)
   */
  truncate?: boolean;
  /**
   * Writes a value as HL7 text. A field definition has it only where the
   * dictionary attaches it to a component: the first component (Time) of the
   * composite `TS` type, 2.2 to 2.5.1, has the DTM conversions.
   */
  encode?: (v: any) => string;
  /**
   * Reads a value into what the library holds. `read` is `true` for a value
   * from HL7 text, which must be in HL7's own format; `false` (or absent) for
   * one given in code, which may be more (a `Date`, an ISO 8601 date/time).
   */
  decode?: (v: any, read?: boolean) => any;
}

/**
 * A data type definition. The dictionary attaches value conversions by type
 * name in every version: `DT` (`toHL7Date()`), `DTM` (`toHL7DateTime()`) and
 * `TM` (`toHL7Time()`) as both `decode` and `encode`; 2.1's `TS`, a primitive
 * there, gets DTM's; `NM` (`toHL7Number()`) and `SI` (`toHL7SequenceId()`) as
 * `decode` only.
 */
export interface HL7DataTypeDefinition {
  /** Description of the data type (`'Extended Person Name'`) */
  desc?: string;
  /** Components by position, for a composite type; absent for a primitive one */
  fields?: Record<
    string, // field index
    HL7FieldDefinition
  >;
  /** Writes a value of the type as HL7 text */
  encode?: (v: any) => string;
  /**
   * Reads a value into what the library holds. `read` is `true` for a value
   * from HL7 text, which must be in HL7's own format; `false` (or absent) for
   * one given in code, which may be more (a `Date`, an ISO 8601 date/time).
   */
  decode?: (v: any, read?: boolean) => any;
}

/** An HL7 table: the values a coded field takes (table 0001: F, M, ...) */
export interface HL7TableDefinition {
  /** Description of the table (`'Administrative Sex'`) */
  desc?: string;
  /** Each code and its text */
  values: Record<string, string>;
}

/** A message structure definition */
export interface HL7MessageDefinition {
  /** Description of the message (`'Admit/visit notification'`) */
  desc?: string;
  /** The message structure: segments and groups keyed by name, ordered by `idx` */
  segments?: Record<string, HL7MessageSegmentsDefinition>;
}

/**
 * A segment or a group in a message structure.
 *
 * @example
 * ```ts
 * dictionaries['2.5'].messages.ADT_A01.segments!.PROCEDURE;
 * // { idx: 15, desc: 'Procedure', segments: {
 * //     PR1: { idx: 0, min: 1, max: 1, desc: 'Procedures' },
 * //     ROL: { idx: 1, desc: 'Role' } } }
 * ```
 */
export interface HL7MessageSegmentsDefinition {
  /** Position among its siblings, from 0 */
  idx: number;
  /** Description */
  desc?: string;
  /** Minimum occurrences; absent is 0 (optional) */
  min?: number;
  /** Maximum occurrences; absent is unbounded (repeating) */
  max?: number;
  /**
   * The segment type, when the key is not it: a segment repeated among its
   * siblings is keyed with a number from the second (the second `PID` of
   * ADT_A17 is `PID2`, with `segment: 'PID'`)
   */
  segment?: string;
  /**
   * A choice: the message carries one of the items in `segments` (an
   * alternative is a segment or a group). ORM_O01's OBR, RQD, RQ1, RXO, ODS,
   * ODT is one. `HL7Message.buildStructureTree()` in `hl7v2` matches the one
   * present.
   */
  choice?: boolean;
  /**
   * For a group, the names the same group has in other versions of the
   * message. `HL7MessageNode.getNode()` in `hl7v2` finds a group by either.
   */
  aliases?: string[];
  /** A group's own structure; absent for a segment */
  segments?: Record<string, HL7MessageSegmentsDefinition>;
}

/**
 * Optionality of a field: `'R'` required, `'O'` optional, `'C'` conditional,
 * `'B'` kept for backward compatibility, `'S'`
 */
export type HL7DatatypeOptional = 'R' | 'O' | 'S' | 'C' | 'B';
/** Repetition of a field: the number of times it may occur, or `'infinite'` */
export type HL7DatatypeRepetition = number | 'infinite';
/* c8 ignore stop */
