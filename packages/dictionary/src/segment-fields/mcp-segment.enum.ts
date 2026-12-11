/**
 * Field positions of the MCP segment, every version together.
 * Defined in 2.8.2 to 2.9.
 */
export enum MCPSegment {
  /** MCP-1 Set ID - MCP (SI). */
  SetID = 1,
  /** MCP-2 Producer's Service/Test/Observation ID (CWE). */
  ProducerSServiceTestObservationID = 2,
  /** MCP-3 Universal Service Price Range - Low Value (MO). */
  UniversalServicePriceRangeLowValue = 3,
  /** MCP-4 Universal Service Price Range - High Value (MO). */
  UniversalServicePriceRangeHighValue = 4,
  /** MCP-5 Reason for Universal Service Cost Range (ST). */
  ReasonForUniversalServiceCostRange = 5,
}
