/**
 * Field positions of the EQL segment (Embedded Query Language), every version together.
 * Defined in 2.3 to 2.5.1.
 */
export enum EQLSegment {
  /** EQL-1 Query Tag (ST). */
  QueryTag = 1,
  /** EQL-2 Query/Response Format Code (ID). */
  QueryResponseFormatCode = 2,
  /** EQL-3 EQL Query Name (CE). */
  EQLQueryName = 3,
  /** EQL-4 EQL Query Statement (ST). */
  EQLQueryStatement = 4,
}
