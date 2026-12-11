/**
 * Field positions of the QPD segment (Query Parameter Definition), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum QPDSegment {
  /** QPD-1 Message Query Name (CWE). */
  MessageQueryName = 1,
  /** QPD-2 Query Tag (ST). */
  QueryTag = 2,
  /** QPD-3 User Parameters (in successive fields) (VARIES). */
  UserParameters = 3,
}
