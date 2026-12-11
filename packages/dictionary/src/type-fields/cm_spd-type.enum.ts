/**
 * Component positions of the CM_SPD data type (Specialty), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_SPDType {
  /** CM_SPD-1 specialty name (ST). */
  SpecialtyName = 1,
  /** CM_SPD-2 governing board (ST). */
  GoverningBoard = 2,
  /** CM_SPD-3 eligible or certified (ID). */
  EligibleOrCertified = 3,
  /** CM_SPD-4 date of certification (DT). */
  DateOfCertification = 4,
}
