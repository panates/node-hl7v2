/**
 * Component positions of the QSC data type (Query Selection Criteria), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum QSCType {
  /** QSC-1 Segment Field Name (ST). */
  SegmentFieldName = 1,
  /** QSC-2 Relational Operator (ID). */
  RelationalOperator = 2,
  /** QSC-3 Value (ST). */
  Value = 3,
  /** QSC-4 Relational Conjunction (ID). */
  RelationalConjunction = 4,
}
