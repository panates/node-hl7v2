/**
 * Field positions of the LAN segment (Language Detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum LANSegment {
  /** LAN-1 Set ID - LAN (SI). */
  SetID = 1,
  /** LAN-2 Language Code (CWE). */
  LanguageCode = 2,
  /** LAN-3 Language Ability Code (CWE). */
  LanguageAbilityCode = 3,
  /** LAN-4 Language Proficiency Code (CWE). */
  LanguageProficiencyCode = 4,
}
