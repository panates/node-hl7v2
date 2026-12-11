/**
 * Component positions of the CM_PLN data type (Practitioner ID Numbers), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_PLNType {
  /** CM_PLN-1 ID number (ST). */
  IDNumber = 1,
  /** CM_PLN-2 type of ID number (IS) (IS). */
  TypeOfIDNumber = 2,
  /** CM_PLN-3 state/other qualifying info (ST). */
  StateOtherQualifyingInfo = 3,
  /** CM_PLN-4 expiration date (DT). In 2.3 only. */
  ExpirationDate = 4,
}
