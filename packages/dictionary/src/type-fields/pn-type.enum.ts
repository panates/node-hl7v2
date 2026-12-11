/**
 * Component positions of the PN data type (Person Name), every version together.
 * Defined in 2.2, 2.3.1 to 2.4.
 */
export enum PNType {
  /** PN-1 family name (FN). */
  FamilyName = 1,
  /** PN-2 given name (ST). */
  GivenName = 2,
  /** PN-3 second and further given names or initials thereof (ST). */
  SecondAndFurtherGivenNamesOrInitialsThereof = 3,
  /** PN-4 suffix (e.g., JR or III) (ST). */
  Suffix = 4,
  /** PN-5 prefix (e.g., DR) (ST). */
  Prefix = 5,
  /** PN-6 degree (e.g., MD) (IS). */
  Degree = 6,
}
