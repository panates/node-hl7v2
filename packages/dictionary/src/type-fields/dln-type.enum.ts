/**
 * Component positions of the DLN data type (Driver's License Number), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum DLNType {
  /** DLN-1 Driver License Number (ST). */
  LicenseNumber = 1,
  /** DLN-2 Issuing State, Province, Country (CWE). */
  IssuingStateProvinceCountry = 2,
  /** DLN-3 Expiration Date (DT). */
  ExpirationDate = 3,
}
