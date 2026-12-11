/**
 * Component positions of the SPD data type (Specialty Description), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum SPDType {
  /** SPD-1 Specialty Name (ST). */
  SpecialtyName = 1,
  /** SPD-2 Governing Board (ST). */
  GoverningBoard = 2,
  /** SPD-3 Eligible or Certified (ID). */
  EligibleOrCertified = 3,
  /** SPD-4 Date of Certification (DT). */
  DateOfCertification = 4,
}
