/**
 * Component positions of the XPN data type (Extended Person Name), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum XPNType {
  /** XPN-1 Family Name (FN). */
  FamilyName = 1,
  /** XPN-2 Given Name (ST). */
  GivenName = 2,
  /** XPN-3 Second and Further Given Names or Initials Thereof (ST). */
  SecondAndFurtherGivenNamesOrInitialsThereof = 3,
  /** XPN-4 Suffix (e.g., JR or III) (ST). */
  Suffix = 4,
  /** XPN-5 Prefix (e.g., DR) (ST). */
  Prefix = 5,
  /** XPN-6 Degree (e.g., MD) (IS). In 2.3 to 2.6 only. */
  Degree = 6,
  /** XPN-7 Name Type Code (ID). */
  NameTypeCode = 7,
  /** XPN-8 Name Representation Code (ID). */
  NameRepresentationCode = 8,
  /** XPN-9 Name Context (CWE). In 2.4 to 2.9 only. */
  NameContext = 9,
  /** XPN-10 Name Validity Range (DR). In 2.4 to 2.6 only. */
  NameValidityRange = 10,
  /** XPN-11 Name Assembly Order (ID). In 2.4 to 2.9 only. */
  NameAssemblyOrder = 11,
  /** XPN-12 Effective Date (DTM). In 2.5 to 2.9 only. */
  EffectiveDate = 12,
  /** XPN-13 Expiration Date (DTM). In 2.5 to 2.9 only. */
  ExpirationDate = 13,
  /** XPN-14 Professional Suffix (ST). In 2.5 to 2.9 only. */
  ProfessionalSuffix = 14,
  /** XPN-15 Called By (ST). In 2.7 to 2.9 only. */
  CalledBy = 15,
}
