/**
 * Component positions of the RCD data type (Row Column Definition), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum RCDType {
  /** RCD-1 Segment Field Name (ST). */
  SegmentFieldName = 1,
  /** RCD-2 HL7 Data Type (ID). */
  HL7DataType = 2,
  /** RCD-3 Maximum Column Width (NM). */
  MaximumColumnWidth = 3,
}
