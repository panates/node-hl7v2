/**
 * Component positions of the PPN data type (Performing Person Time Stamp), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PPNType {
  /** PPN-1 Person Identifier (ST). */
  PersonIdentifier = 1,
  /** PPN-2 Family Name (FN). */
  FamilyName = 2,
  /** PPN-3 Given Name (ST). */
  GivenName = 3,
  /** PPN-4 Second and Further Given Names or Initials Thereof (ST). */
  SecondAndFurtherGivenNamesOrInitialsThereof = 4,
  /** PPN-5 Suffix (e.g., JR or III) (ST). */
  Suffix = 5,
  /** PPN-6 Prefix (e.g., DR) (ST). */
  Prefix = 6,
  /** PPN-7 Degree (e.g., MD) (IS). In 2.3 to 2.6 only. */
  Degree = 7,
  /** PPN-8 Source Table (CWE). In 2.3 to 2.8.2 only. */
  SourceTable = 8,
  /** PPN-9 Assigning Authority (HD). */
  AssigningAuthority = 9,
  /** PPN-10 Name Type Code (ID). */
  NameTypeCode = 10,
  /** PPN-11 Identifier Check Digit (ST). */
  IdentifierCheckDigit = 11,
  /** PPN-12 Check Digit Scheme (ID). */
  CheckDigitScheme = 12,
  /** PPN-13 Identifier Type Code (ID). */
  IdentifierTypeCode = 13,
  /** PPN-14 Assigning Facility (HD). */
  AssigningFacility = 14,
  /** PPN-15 Date/Time Action Performed (DTM). */
  DateTimeActionPerformed = 15,
  /** PPN-16 Name Representation Code (ID). In 2.3.1 to 2.9 only. */
  NameRepresentationCode = 16,
  /** PPN-17 Name Context (CWE). In 2.4 to 2.9 only. */
  NameContext = 17,
  /** PPN-18 Name Validity Range (DR). In 2.4 to 2.6 only. */
  NameValidityRange = 18,
  /** PPN-19 Name Assembly Order (ID). In 2.4 to 2.9 only. */
  NameAssemblyOrder = 19,
  /** PPN-20 Effective Date (DTM). In 2.5 to 2.9 only. */
  EffectiveDate = 20,
  /** PPN-21 Expiration Date (DTM). In 2.5 to 2.9 only. */
  ExpirationDate = 21,
  /** PPN-22 Professional Suffix (ST). In 2.5 to 2.9 only. */
  ProfessionalSuffix = 22,
  /** PPN-23 Assigning Jurisdiction (CWE). In 2.5 to 2.9 only. */
  AssigningJurisdiction = 23,
  /** PPN-24 Assigning Agency or Department (CWE). In 2.5 to 2.9 only. */
  AssigningAgencyOrDepartment = 24,
  /** PPN-25 Security Check (ST). In 2.7 to 2.9 only. */
  SecurityCheck = 25,
  /** PPN-26 Security Check Scheme (ID). In 2.7 to 2.9 only. */
  SecurityCheckScheme = 26,
}
