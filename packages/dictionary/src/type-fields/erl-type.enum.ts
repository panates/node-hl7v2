/**
 * Component positions of the ERL data type (Error Location), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum ERLType {
  /** ERL-1 Segment ID (ST). */
  SegmentID = 1,
  /** ERL-2 Segment Sequence (SI). */
  SegmentSequence = 2,
  /** ERL-3 Field Position (SI). */
  FieldPosition = 3,
  /** ERL-4 Field Repetition (SI). */
  FieldRepetition = 4,
  /** ERL-5 Component Number (SI). */
  ComponentNumber = 5,
  /** ERL-6 Sub-Component Number (SI). */
  SubComponentNumber = 6,
}
