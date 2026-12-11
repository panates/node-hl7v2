/**
 * Component positions of the XON data type (Extended Composite Name and Identification Number for Organizations), every version together.
 * Defined in 2.1, 2.3 to 2.9.
 */
export enum XONType {
  /** XON-1 Organization Name (ST). */
  OrganizationName = 1,
  /** XON-2 Organization Name Type Code (CWE). */
  OrganizationNameTypeCode = 2,
  /** XON-3 ID Number (NM). In 2.1 to 2.6 only. */
  IDNumber = 3,
  /** XON-4 Identifier Check Digit (NM). In 2.1 to 2.7.1 only. */
  IdentifierCheckDigit = 4,
  /** XON-5 Check Digit Scheme (ID). In 2.1 to 2.7.1 only. */
  CheckDigitScheme = 5,
  /** XON-6 Assigning Authority (HD). */
  AssigningAuthority = 6,
  /** XON-7 Identifier Type Code (ID). */
  IdentifierTypeCode = 7,
  /** XON-8 Assigning Facility (HD). */
  AssigningFacility = 8,
  /** XON-9 Name Representation Code (ID). In 2.3.1 to 2.9 only. */
  NameRepresentationCode = 9,
  /** XON-10 Organization Identifier (ST). In 2.5 to 2.9 only. */
  OrganizationIdentifier = 10,
}
