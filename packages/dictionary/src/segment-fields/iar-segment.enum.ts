/**
 * Field positions of the IAR segment (allergy reaction), every version together.
 * Defined in 2.7 to 2.9.
 */
export enum IARSegment {
  /** IAR-1 Allergy Reaction Code (CWE). */
  AllergyReactionCode = 1,
  /** IAR-2 Allergy Severity Code (CWE). */
  AllergySeverityCode = 2,
  /** IAR-3 Sensitivity to Causative Agent Code (CWE). */
  SensitivityToCausativeAgentCode = 3,
  /** IAR-4 Management (ST). */
  Management = 4,
}
