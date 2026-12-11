/**
 * Component positions of the ELD data type (Error Location and Description), every version together.
 * Defined in 2.3.1 to 2.6.
 */
export enum ELDType {
  /** ELD-1 Segment ID (ST). */
  SegmentID = 1,
  /** ELD-2 Segment Sequence (NM). */
  SegmentSequence = 2,
  /** ELD-3 Field Position (NM). */
  FieldPosition = 3,
  /** ELD-4 Code Identifying Error (CWE). */
  CodeIdentifyingError = 4,
}
