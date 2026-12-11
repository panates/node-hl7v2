/**
 * Field positions of the PDA segment (Patient Death and Autopsy), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum PDASegment {
  /** PDA-1 Death Cause Code (CWE). */
  DeathCauseCode = 1,
  /** PDA-2 Death Location (PL). */
  DeathLocation = 2,
  /** PDA-3 Death Certified Indicator (ID). */
  DeathCertifiedIndicator = 3,
  /** PDA-4 Death Certificate Signed Date/Time (DTM). */
  DeathCertificateSignedDateTime = 4,
  /** PDA-5 Death Certified By (XCN). */
  DeathCertifiedBy = 5,
  /** PDA-6 Autopsy Indicator (ID). */
  AutopsyIndicator = 6,
  /** PDA-7 Autopsy Start and End Date/Time (DR). */
  AutopsyStartAndEndDateTime = 7,
  /** PDA-8 Autopsy Performed By (XCN). */
  AutopsyPerformedBy = 8,
  /** PDA-9 Coroner Indicator (ID). */
  CoronerIndicator = 9,
}
