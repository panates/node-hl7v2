/**
 * Component positions of the AD data type (Address), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum ADType {
  /** AD-1 Street Address (ST). */
  StreetAddress = 1,
  /** AD-2 Other Designation (ST). */
  OtherDesignation = 2,
  /** AD-3 City (ST). */
  City = 3,
  /** AD-4 State or Province (ST). */
  StateOrProvince = 4,
  /** AD-5 Zip or Postal Code (ST). */
  ZipOrPostalCode = 5,
  /** AD-6 Country (ID). */
  Country = 6,
  /** AD-7 Address Type (ID). */
  AddressType = 7,
  /** AD-8 Other Geographic Designation (ST). */
  OtherGeographicDesignation = 8,
}
