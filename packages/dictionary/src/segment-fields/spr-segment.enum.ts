/**
 * Field positions of the SPR segment (Stored Procedure Request Definition), every version together.
 * Defined in 2.3 to 2.5.1.
 */
export enum SPRSegment {
  /** SPR-1 Query Tag (ST). */
  QueryTag = 1,
  /** SPR-2 Query/Response Format Code (ID). */
  QueryResponseFormatCode = 2,
  /** SPR-3 Stored Procedure Name (CE). */
  StoredProcedureName = 3,
  /** SPR-4 Input Parameter List (QIP). */
  InputParameterList = 4,
}
