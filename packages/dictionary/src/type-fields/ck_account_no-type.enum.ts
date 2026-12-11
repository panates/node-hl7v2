/**
 * Component positions of the CK_ACCOUNT_NO data type (Account Number), every version together.
 * Defined in 2.2.
 */
export enum CK_ACCOUNT_NOType {
  /** CK_ACCOUNT_NO-1 account number (NM). */
  AccountNumber = 1,
  /** CK_ACCOUNT_NO-2 Check digit (NM). */
  CheckDigit = 2,
  /** CK_ACCOUNT_NO-3 Check digit scheme (ID). */
  CheckDigitScheme = 3,
  /** CK_ACCOUNT_NO-4 Facility ID (ID). */
  FacilityID = 4,
}
