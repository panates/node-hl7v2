/**
 * Component positions of the XAD data type (Extended Address), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum XADType {
  /** XAD-1 Street Address (SAD). */
  StreetAddress = 1,
  /** XAD-2 Other Designation (ST). */
  OtherDesignation = 2,
  /** XAD-3 City (ST). */
  City = 3,
  /** XAD-4 State or Province (ST). */
  StateOrProvince = 4,
  /** XAD-5 Zip or Postal Code (ST). */
  ZipOrPostalCode = 5,
  /** XAD-6 Country (ID). */
  Country = 6,
  /** XAD-7 Address Type (ID). */
  AddressType = 7,
  /** XAD-8 Other Geographic Designation (ST). */
  OtherGeographicDesignation = 8,
  /** XAD-9 County/Parish Code (CWE). */
  CountyParishCode = 9,
  /** XAD-10 Census Tract (CWE). */
  CensusTract = 10,
  /** XAD-11 Address Representation Code (ID). In 2.3.1 to 2.9 only. */
  AddressRepresentationCode = 11,
  /** XAD-12 Address Validity Range (DR). In 2.4 to 2.6 only. */
  AddressValidityRange = 12,
  /** XAD-13 Effective Date (DTM). In 2.5 to 2.9 only. */
  EffectiveDate = 13,
  /** XAD-14 Expiration Date (DTM). In 2.5 to 2.9 only. */
  ExpirationDate = 14,
  /** XAD-15 Expiration Reason (CWE). In 2.6 to 2.9 only. */
  ExpirationReason = 15,
  /** XAD-16 Temporary Indicator (ID). In 2.6 to 2.9 only. */
  TemporaryIndicator = 16,
  /** XAD-17 Bad Address Indicator (ID). In 2.6 to 2.9 only. */
  BadAddressIndicator = 17,
  /** XAD-18 Address Usage (ID). In 2.6 to 2.9 only. */
  AddressUsage = 18,
  /** XAD-19 Addressee (ST). In 2.6 to 2.9 only. */
  Addressee = 19,
  /** XAD-20 Comment (ST). In 2.6 to 2.9 only. */
  Comment = 20,
  /** XAD-21 Preference Order (NM). In 2.6 to 2.9 only. */
  PreferenceOrder = 21,
  /** XAD-22 Protection Code (CWE). In 2.6 to 2.9 only. */
  ProtectionCode = 22,
  /** XAD-23 Address Identifier (EI). In 2.6 to 2.9 only. */
  AddressIdentifier = 23,
}
