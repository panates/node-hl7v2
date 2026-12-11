/**
 * Component positions of the XTN data type (Extended Telecommunication Number), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum XTNType {
  /** XTN-1 Telephone Number (ST). In 2.3 to 2.5.1 only. */
  TelephoneNumber = 1,
  /** XTN-2 Telecommunication Use Code (ID). */
  TelecommunicationUseCode = 2,
  /** XTN-3 Telecommunication Equipment Type (ID). */
  TelecommunicationEquipmentType = 3,
  /** XTN-4 Communication Address (ST). */
  CommunicationAddress = 4,
  /** XTN-5 Country Code (SNM). */
  CountryCode = 5,
  /** XTN-6 Area/City Code (SNM). */
  AreaCityCode = 6,
  /** XTN-7 Local Number (SNM). */
  LocalNumber = 7,
  /** XTN-8 Extension (SNM). */
  Extension = 8,
  /** XTN-9 Any Text (ST). */
  AnyText = 9,
  /** XTN-10 Extension Prefix (ST). In 2.5 to 2.9 only. */
  ExtensionPrefix = 10,
  /** XTN-11 Speed Dial Code (ST). In 2.5 to 2.9 only. */
  SpeedDialCode = 11,
  /** XTN-12 Unformatted Telephone Number (ST). In 2.5 to 2.9 only. */
  UnformattedTelephoneNumber = 12,
  /** XTN-13 Effective Start Date (DTM). In 2.6 to 2.9 only. */
  EffectiveStartDate = 13,
  /** XTN-14 Expiration Date (DTM). In 2.6 to 2.9 only. */
  ExpirationDate = 14,
  /** XTN-15 Expiration Reason (CWE). In 2.6 to 2.9 only. */
  ExpirationReason = 15,
  /** XTN-16 Protection Code (CWE). In 2.6 to 2.9 only. */
  ProtectionCode = 16,
  /** XTN-17 Shared Telecommunication Identifier (EI). In 2.6 to 2.9 only. */
  SharedTelecommunicationIdentifier = 17,
  /** XTN-18 Preference Order (NM). In 2.6 to 2.9 only. */
  PreferenceOrder = 18,
}
