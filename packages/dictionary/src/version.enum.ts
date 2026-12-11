/**
 * An HL7 version string. The type takes any two- or three-part version; the
 * namespace of the same name holds a constant for each version with a
 * dictionary.
 *
 * `HL7Version` is a namespace of constants, not a TypeScript `enum`.
 * `HL7Version.v2_1` is typed `HL7Version`; the other constants have their
 * literal types (`'2.5'`).
 */
export type HL7Version =
  `${number}.${number}` | `${number}.${number}.${number}`;

/** A constant for each HL7 version with a dictionary */
export namespace HL7Version {
  /** HL7 v2.1 */
  export const v2_1: HL7Version = '2.1';
  /** HL7 v2.2 */
  export const v2_2 = '2.2';
  /** HL7 v2.3 */
  export const v2_3 = '2.3';
  /** HL7 v2.3.1 */
  export const v2_3_1 = '2.3.1';
  /** HL7 v2.4 */
  export const v2_4 = '2.4';
  /** HL7 v2.5 */
  export const v2_5 = '2.5';
  /** HL7 v2.5.1 */
  export const v2_5_1 = '2.5.1';
  /** HL7 v2.6 */
  export const v2_6 = '2.6';
  /** HL7 v2.7 */
  export const v2_7 = '2.7';
  /** HL7 v2.7.1 */
  export const v2_7_1 = '2.7.1';
  /** HL7 v2.8 */
  export const v2_8 = '2.8';
  /** HL7 v2.8.1 */
  export const v2_8_1 = '2.8.1';
  /** HL7 v2.8.2 */
  export const v2_8_2 = '2.8.2';
  /** HL7 v2.9 */
  export const v2_9 = '2.9';
}
