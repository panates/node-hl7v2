/**
 * Component positions of the CM_ELD data type (Error), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_ELDType {
  /** CM_ELD-1 segment ID (ST). */
  SegmentID = 1,
  /** CM_ELD-2 sequence (NM). */
  Sequence = 2,
  /** CM_ELD-3 field position (NM). */
  FieldPosition = 3,
  /** CM_ELD-4 code identifying error (CE). */
  CodeIdentifyingError = 4,
}
