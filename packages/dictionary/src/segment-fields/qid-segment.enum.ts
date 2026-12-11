/**
 * Field positions of the QID segment (Query Identification), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum QIDSegment {
  /** QID-1 Query Tag (ST). */
  QueryTag = 1,
  /** QID-2 Message Query Name (CWE). */
  MessageQueryName = 2,
}
