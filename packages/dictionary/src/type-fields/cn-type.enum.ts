/**
 * Component positions of the CN data type (Composite ID Number And Name), every version together.
 * Defined in 2.2 to 2.4.
 */
export enum CNType {
  /** CN-1 ID number (ST) (ST). */
  IDNumber = 1,
  /** CN-2 family name (FN). */
  FamilyName = 2,
  /** CN-3 given name (ST). */
  GivenName = 3,
  /** CN-4 second and further given names or initials thereof (ST). */
  SecondAndFurtherGivenNamesOrInitialsThereof = 4,
  /** CN-5 suffix (e.g., JR or III) (ST). */
  Suffix = 5,
  /** CN-6 prefix (e.g., DR) (ST). */
  Prefix = 6,
  /** CN-7 degree (e.g., MD) (IS). */
  Degree = 7,
  /** CN-8 source table (IS). */
  SourceTable = 8,
  /** CN-9 assigning authority (HD). */
  AssigningAuthority = 9,
  /** CN-10 Telefon (TN). In 2.2 only. */
  Telefon = 10,
  /** CN-11 Faxnummer (TN). In 2.2 only. */
  Faxnummer = 11,
  /** CN-12 Online-Nummer (TN). In 2.2 only. */
  OnlineNummer = 12,
  /** CN-13 E-Mail (ST). In 2.2 only. */
  EMail = 13,
}
