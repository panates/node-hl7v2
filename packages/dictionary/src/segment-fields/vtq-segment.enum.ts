/**
 * Field positions of the VTQ segment (Virtual Table Query Request), every version together.
 * Defined in 2.3 to 2.5.1.
 */
export enum VTQSegment {
  /** VTQ-1 Query Tag (ST). */
  QueryTag = 1,
  /** VTQ-2 Query/Response Format Code (ID). */
  QueryResponseFormatCode = 2,
  /** VTQ-3 VT Query Name (CE). */
  VTQueryName = 3,
  /** VTQ-4 Virtual Table Name (CE). */
  VirtualTableName = 4,
  /** VTQ-5 Selection Criteria (QSC). */
  SelectionCriteria = 5,
}
