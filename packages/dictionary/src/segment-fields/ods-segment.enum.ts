/**
 * Field positions of the ODS segment (Dietary Orders, Supplements, and Preferences), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum ODSSegment {
  /** ODS-1 Type (ID). */
  Type = 1,
  /** ODS-2 Service Period (CWE). */
  ServicePeriod = 2,
  /** ODS-3 Diet, Supplement, or Preference Code (CWE). */
  DietSupplementOrPreferenceCode = 3,
  /** ODS-4 Text Instruction (ST). */
  TextInstruction = 4,
}
