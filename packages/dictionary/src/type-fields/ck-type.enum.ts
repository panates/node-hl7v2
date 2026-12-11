/**
 * Component positions of the CK data type (Composite ID With Check Digit), every version together.
 * Defined in 2.3 to 2.4.
 */
export enum CKType {
  /** CK-1 ID number (NM) (NM). */
  IDNumber = 1,
  /** CK-2 check digit (NM) (NM). */
  CheckDigit = 2,
  /** CK-3 code identifying the check digit scheme employed (ID). */
  CodeIdentifyingTheCheckDigitSchemeEmployed = 3,
  /** CK-4 assigning authority (HD). */
  AssigningAuthority = 4,
}
