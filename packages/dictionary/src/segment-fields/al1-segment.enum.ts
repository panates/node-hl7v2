/**
 * Field positions of the AL1 segment (Patient Allergy Information), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum AL1Segment {
  /** AL1-1 Set ID - AL1 (SI). */
  SetID = 1,
  /** AL1-2 Allergen Type Code (CWE). */
  AllergenTypeCode = 2,
  /** AL1-3 Allergen Code/Mnemonic/Description (CWE). */
  AllergenCodeMnemonicDescription = 3,
  /** AL1-4 Allergy Severity Code (CWE). */
  AllergySeverityCode = 4,
  /** AL1-5 Allergy Reaction Code (ST). */
  AllergyReactionCode = 5,
  /** AL1-6 Identification Date (DT). In 2.2 to 2.6 only. */
  IdentificationDate = 6,
}
