/**
 * Component positions of the OSP data type (Occurrence Span Code and Date), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum OSPType {
  /** OSP-1 Occurrence Span Code (CNE). */
  OccurrenceSpanCode = 1,
  /** OSP-2 Occurrence Span Start Date (DT). */
  OccurrenceSpanStartDate = 2,
  /** OSP-3 Occurrence Span Stop Date (DT). */
  OccurrenceSpanStopDate = 3,
}
