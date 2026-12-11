/**
 * Field positions of the RCP segment (Response Control Parameter), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum RCPSegment {
  /** RCP-1 Query Priority (ID). */
  QueryPriority = 1,
  /** RCP-2 Quantity Limited Request (CQ). */
  QuantityLimitedRequest = 2,
  /** RCP-3 Response Modality (CNE). */
  ResponseModality = 3,
  /** RCP-4 Execution and Delivery Time (DTM). */
  ExecutionAndDeliveryTime = 4,
  /** RCP-5 Modify Indicator (ID). */
  ModifyIndicator = 5,
  /** RCP-6 Sort-by Field (SRT). */
  SortByField = 6,
  /** RCP-7 Segment group inclusion (ID). */
  SegmentGroupInclusion = 7,
}
