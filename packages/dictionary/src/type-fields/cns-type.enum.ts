/**
 * Component positions of the CNS data type (Composite ID Number And Name Simplified), every version together.
 * Defined in 2.3.1.
 */
export enum CNSType {
  /** CNS-1 ID number (ST) (ST). */
  IDNumber = 1,
  /** CNS-2 family name (ST). */
  FamilyName = 2,
  /** CNS-3 given name (ST). */
  GivenName = 3,
  /** CNS-4 second and further given names or initials thereof (ST). */
  SecondAndFurtherGivenNamesOrInitialsThereof = 4,
  /** CNS-5 suffix (e.g., JR or III) (ST). */
  Suffix = 5,
  /** CNS-6 prefix (e.g., DR) (ST). */
  Prefix = 6,
  /** CNS-7 degree (e.g., MD) (IS). */
  Degree = 7,
  /** CNS-8 source table (IS). */
  SourceTable = 8,
  /** CNS-9 assigning authority namespace ID (IS). */
  AssigningAuthorityNamespaceID = 9,
  /** CNS-10 assigning authority universal ID (ST). */
  AssigningAuthorityUniversalID = 10,
  /** CNS-11 assigning authority universal ID type (ID). */
  AssigningAuthorityUniversalIDType = 11,
}
