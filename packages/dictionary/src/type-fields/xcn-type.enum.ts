/**
 * Component positions of the XCN data type (Extended Composite ID Number and Name for Persons), every version together.
 * Defined in 2.1, 2.3 to 2.9.
 */
export enum XCNType {
  /** XCN-1 Person Identifier (ST). */
  PersonIdentifier = 1,
  /** XCN-2 Family Name (FN). */
  FamilyName = 2,
  /** XCN-3 Given Name (ST). */
  GivenName = 3,
  /** XCN-4 Second and Further Given Names or Initials Thereof (ST). */
  SecondAndFurtherGivenNamesOrInitialsThereof = 4,
  /** XCN-5 Suffix (e.g., JR or III) (ST). */
  Suffix = 5,
  /** XCN-6 Prefix (e.g., DR) (ST). */
  Prefix = 6,
  /** XCN-7 Degree (e.g., MD) (IS). In 2.1 to 2.6 only. */
  Degree = 7,
  /** XCN-8 Source Table (CWE). */
  SourceTable = 8,
  /** XCN-9 Assigning Authority (HD). */
  AssigningAuthority = 9,
  /** XCN-10 Name Type Code (ID). */
  NameTypeCode = 10,
  /** XCN-11 Identifier Check Digit (ST). */
  IdentifierCheckDigit = 11,
  /** XCN-12 Check Digit Scheme (ID). */
  CheckDigitScheme = 12,
  /** XCN-13 Identifier Type Code (ID). */
  IdentifierTypeCode = 13,
  /** XCN-14 Assigning Facility (HD). */
  AssigningFacility = 14,
  /** XCN-15 Name Representation Code (ID). In 2.3.1 to 2.9 only. */
  NameRepresentationCode = 15,
  /** XCN-16 Name Context (CWE). In 2.4 to 2.9 only. */
  NameContext = 16,
  /** XCN-17 Name Validity Range (DR). In 2.4 to 2.6 only. */
  NameValidityRange = 17,
  /** XCN-18 Name Assembly Order (ID). In 2.4 to 2.9 only. */
  NameAssemblyOrder = 18,
  /** XCN-19 Effective Date (DTM). In 2.5 to 2.9 only. */
  EffectiveDate = 19,
  /** XCN-20 Expiration Date (DTM). In 2.5 to 2.9 only. */
  ExpirationDate = 20,
  /** XCN-21 Professional Suffix (ST). In 2.5 to 2.9 only. */
  ProfessionalSuffix = 21,
  /** XCN-22 Assigning Jurisdiction (CWE). In 2.5 to 2.9 only. */
  AssigningJurisdiction = 22,
  /** XCN-23 Assigning Agency or Department (CWE). In 2.5 to 2.9 only. */
  AssigningAgencyOrDepartment = 23,
  /** XCN-24 Security Check (ST). In 2.7 to 2.9 only. */
  SecurityCheck = 24,
  /** XCN-25 Security Check Scheme (ID). In 2.7 to 2.9 only. */
  SecurityCheckScheme = 25,
}
