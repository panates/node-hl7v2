/**
 * Field positions of the DSC segment (Continuation Pointer), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum DSCSegment {
  /** DSC-1 Continuation Pointer (ST). */
  ContinuationPointer = 1,
  /** DSC-2 Continuation Style (ID). In 2.4 to 2.9 only. */
  ContinuationStyle = 2,
}
