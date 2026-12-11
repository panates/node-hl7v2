/**
 * Field positions of the NST segment (Application control level statistics), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum NSTSegment {
  /** NST-1 Statistics Available (ID). */
  StatisticsAvailable = 1,
  /** NST-2 Source Identifier (ST). */
  SourceIdentifier = 2,
  /** NST-3 Source Type (ID). */
  SourceType = 3,
  /** NST-4 Statistics Start (DTM). */
  StatisticsStart = 4,
  /** NST-5 Statistics End (DTM). */
  StatisticsEnd = 5,
  /** NST-6 Receive Character Count (NM). */
  ReceiveCharacterCount = 6,
  /** NST-7 Send Character Count (NM). */
  SendCharacterCount = 7,
  /** NST-8 Messages Received (NM). */
  MessagesReceived = 8,
  /** NST-9 Messages Sent (NM). */
  MessagesSent = 9,
  /** NST-10 Checksum Errors Received (NM). */
  ChecksumErrorsReceived = 10,
  /** NST-11 Length Errors Received (NM). */
  LengthErrorsReceived = 11,
  /** NST-12 Other Errors Received (NM). */
  OtherErrorsReceived = 12,
  /** NST-13 Connect Timeouts (NM). */
  ConnectTimeouts = 13,
  /** NST-14 Receive Timeouts (NM). */
  ReceiveTimeouts = 14,
  /** NST-15 Application control-level Errors (NM). */
  ApplicationControlLevelErrors = 15,
}
