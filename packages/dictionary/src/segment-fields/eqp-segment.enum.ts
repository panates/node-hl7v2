/**
 * Field positions of the EQP segment (Equipment/log Service), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum EQPSegment {
  /** EQP-1 Event type (CWE). */
  EventType = 1,
  /** EQP-2 File Name (ST). */
  FileName = 2,
  /** EQP-3 Start Date/Time (DTM). */
  StartDateTime = 3,
  /** EQP-4 End Date/Time (DTM). */
  EndDateTime = 4,
  /** EQP-5 Transaction Data (FT). */
  TransactionData = 5,
}
