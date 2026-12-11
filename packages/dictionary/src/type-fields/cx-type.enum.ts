/**
 * Component positions of the CX data type (Extended Composite ID with Check Digit), every version together.
 * Defined in 2.1, 2.3 to 2.9.
 */
export enum CXType {
  /** CX-1 ID Number (ST). */
  IDNumber = 1,
  /** CX-2 Identifier Check Digit (ST). */
  IdentifierCheckDigit = 2,
  /** CX-3 Check Digit Scheme (ID). */
  CheckDigitScheme = 3,
  /** CX-4 Assigning Authority (HD). */
  AssigningAuthority = 4,
  /** CX-5 Identifier Type Code (ID). */
  IdentifierTypeCode = 5,
  /** CX-6 Assigning Facility (HD). */
  AssigningFacility = 6,
  /** CX-7 Effective Date (DT). In 2.4 to 2.9 only. */
  EffectiveDate = 7,
  /** CX-8 Expiration Date (DT). In 2.4 to 2.9 only. */
  ExpirationDate = 8,
  /** CX-9 Assigning Jurisdiction (CWE). In 2.5 to 2.9 only. */
  AssigningJurisdiction = 9,
  /** CX-10 Assigning Agency or Department (CWE). In 2.5 to 2.9 only. */
  AssigningAgencyOrDepartment = 10,
  /** CX-11 Security Check (ST). In 2.7 to 2.9 only. */
  SecurityCheck = 11,
  /** CX-12 Security Check Scheme (ID). In 2.7 to 2.9 only. */
  SecurityCheckScheme = 12,
}
