/**
 * Field positions of the BTS segment (Batch Trailer), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum BTSSegment {
  /** BTS-1 Batch Message Count (ST). */
  BatchMessageCount = 1,
  /** BTS-2 Batch Comment (ST). */
  BatchComment = 2,
  /** BTS-3 Batch Totals (NM). */
  BatchTotals = 3,
}
