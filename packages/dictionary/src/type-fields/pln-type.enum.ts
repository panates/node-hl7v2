/**
 * Component positions of the PLN data type (Practitioner License or Other ID Number), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum PLNType {
  /** PLN-1 ID Number (ST). */
  IDNumber = 1,
  /** PLN-2 Type of ID Number (CWE). */
  TypeOfIDNumber = 2,
  /** PLN-3 State/other Qualifying Information (ST). */
  StateOtherQualifyingInformation = 3,
  /** PLN-4 Expiration Date (DT). */
  ExpirationDate = 4,
}
