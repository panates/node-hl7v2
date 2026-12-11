/**
 * The HL7 v2 definitions that `hl7v2` parses, writes and validates with:
 * segments, data types, message structures and tables of every version from
 * 2.1 to 2.9.
 *
 * - {@link dictionaries} holds one {@link HL7Dictionary} per version. A
 *   version is built the first time it is used.
 * - The definitions follow HL7's own v2 XML schemas. A field a version
 *   withdrew is absent, and the fields after it keep their numbers. A trigger
 *   event uses the definition of its message structure: ADT_A04 is ADT_A01.
 * - A definition that is the same in several versions is one frozen object
 *   that they share. Change a dictionary with `extend()` or the
 *   `overwrite...()` methods, which copy what they change.
 * - Date and number functions convert the values of the DT, DTM, TS, TM, NM
 *   and SI data types.
 *
 * Field enums give positions by name, one enum per segment
 * (`PIDSegment.PatientName` is 5) and one per composite data type
 * (`XPNType.GivenName` is 2). One enum covers every version, because HL7
 * never reuses a field number. So a member is not always a field of every
 * version: `DG1Segment.DiagnosisCodingMethod` (2) is not a field of 2.6's
 * DG1. The member names are the keys of the object types.
 *
 * The object types are types only, with nothing in the JavaScript output.
 * They describe segments, data types and messages as the plain objects
 * `hl7v2` reads and writes:
 *
 * - `PIDObject`, `XPNObject` and the other `<ID>Object` types cover every
 *   version at once. A field's type is the union of its types across
 *   versions, and a field that repeats in any version is an array.
 * - `HL7SegmentObject<'2.5', 'PID'>`, `HL7DataTypeObject<'2.5', 'XPN'>` and
 *   `HL7VersionMessages['2.5']['ORU_R01']` are exact for one version.
 * - Every property is optional and may be `null`. A primitive value is a
 *   string, an NM or SI value a number or string, and a composite value an
 *   object.
 *
 * @example
 * ```ts
 * import { dictionaries, PIDSegment } from 'hl7v2-dictionary';
 * import type { PIDObject } from 'hl7v2-dictionary';
 *
 * dictionaries['2.5'].segments.PID.fields[PIDSegment.DateTimeOfBirth].type; // 'TS'
 *
 * const pid: PIDObject = {
 *   SetID: 1,
 *   PatientName: [{ FamilyName: 'Doe', GivenName: 'John' }],
 * };
 * ```
 *
 * The data is generated from the HL7 v2 XML schemas and the `hl7-dictionary`
 * package by `support/build-dictionary.mts`, and the enums and object types
 * by `support/build-field-enums.mts`.
 *
 * Guides: {@link https://github.com/panates/node-hl7v2/blob/main/docs/dictionary.md | Dictionary},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/dates-and-numbers.md | Dates and numbers},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/objects.md | Objects}, {@link https://github.com/panates/node-hl7v2/blob/main/docs/typescript.md | TypeScript}.
 *
 * @packageDocumentation
 */
export * from './hl7-date.util.js';
export * from './hl7-dictionaries.js';
export * from './hl7-dictionary.js';
export * from './hl7-number.util.js';
export * from './segment-fields/index.js';
export type * from './segment-objects.js';
export * from './tables/index.js';
export * from './type-fields/index.js';
export * from './types.js';
export * from './version.enum.js';
export type * from './versioned-messages.js';
export type * from './versioned-objects.js';
