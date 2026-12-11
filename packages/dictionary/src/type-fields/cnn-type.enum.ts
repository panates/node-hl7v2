/**
 * Component positions of the CNN data type (Composite ID Number and Name Simplified), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum CNNType {
  /** CNN-1 ID Number (ST). */
  IDNumber = 1,
  /** CNN-2 Family Name (ST). */
  FamilyName = 2,
  /** CNN-3 Given Name (ST). */
  GivenName = 3,
  /** CNN-4 Second and Further Given Names or Initials Thereof (ST). */
  SecondAndFurtherGivenNamesOrInitialsThereof = 4,
  /** CNN-5 Suffix (e.g., JR or III) (ST). */
  Suffix = 5,
  /** CNN-6 Prefix (e.g., DR) (ST). */
  Prefix = 6,
  /** CNN-7 Degree (e.g., MD) (IS). */
  Degree = 7,
  /** CNN-8 Source Table (IS). */
  SourceTable = 8,
  /** CNN-9 Assigning Authority - Namespace ID (IS). */
  AssigningAuthorityNamespaceID = 9,
  /** CNN-10 Assigning Authority - Universal ID (ST). */
  AssigningAuthorityUniversalID = 10,
  /** CNN-11 Assigning Authority - Universal ID Type (ID). */
  AssigningAuthorityUniversalIDType = 11,
}
