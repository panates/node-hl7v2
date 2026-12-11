/**
 * Field positions of the EVN segment (Event Type), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum EVNSegment {
  /** EVN-1 Event Type Code (ID). In 2.1 to 2.6 only. */
  EventTypeCode = 1,
  /** EVN-2 Recorded Date/Time (DTM). */
  RecordedDateTime = 2,
  /** EVN-3 Date/Time Planned Event (DTM). */
  DateTimePlannedEvent = 3,
  /** EVN-4 Event Reason Code (CWE). */
  EventReasonCode = 4,
  /** EVN-5 Operator ID (XCN). In 2.2 to 2.9 only. */
  OperatorID = 5,
  /** EVN-6 Event Occurred (DTM). In 2.3 to 2.9 only. */
  EventOccurred = 6,
  /** EVN-7 Event Facility (HD). In 2.4 to 2.9 only. */
  EventFacility = 7,
}
