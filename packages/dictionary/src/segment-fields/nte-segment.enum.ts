/**
 * Field positions of the NTE segment (Notes and Comments), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum NTESegment {
  /** NTE-1 Set ID - NTE (SI). */
  SetID = 1,
  /** NTE-2 Source of Comment (ID). */
  SourceOfComment = 2,
  /** NTE-3 Comment (FT). */
  Comment = 3,
  /** NTE-4 Comment Type (CWE). In 2.3.1 to 2.9 only. */
  CommentType = 4,
  /** NTE-5 Entered By (XCN). In 2.6 to 2.9 only. */
  EnteredBy = 5,
  /** NTE-6 Entered Date/Time (DTM). In 2.6 to 2.9 only. */
  EnteredDateTime = 6,
  /** NTE-7 Effective Start Date (DTM). In 2.6 to 2.9 only. */
  EffectiveStartDate = 7,
  /** NTE-8 Expiration Date (DTM). In 2.6 to 2.9 only. */
  ExpirationDate = 8,
  /** NTE-9 Coded Comment (CWE). In 2.9 only. */
  CodedComment = 9,
}
