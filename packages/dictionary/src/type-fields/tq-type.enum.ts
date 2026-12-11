/**
 * Component positions of the TQ data type (Timing Quantity), every version together.
 * Defined in 2.2 to 2.6.
 */
export enum TQType {
  /** TQ-1 Quantity (CQ). */
  Quantity = 1,
  /** TQ-2 Interval (RI). */
  Interval = 2,
  /** TQ-3 Duration (ST). */
  Duration = 3,
  /** TQ-4 Start Date/Time (DTM). */
  StartDateTime = 4,
  /** TQ-5 End Date/Time (DTM). */
  EndDateTime = 5,
  /** TQ-6 Priority (ST). */
  Priority = 6,
  /** TQ-7 Condition (ST). */
  Condition = 7,
  /** TQ-8 Text (TX). */
  Text = 8,
  /** TQ-9 Conjunction (ID). */
  Conjunction = 9,
  /** TQ-10 Order Sequencing (OSD). */
  OrderSequencing = 10,
  /** TQ-11 Occurrence Duration (CWE). In 2.3.1 to 2.6 only. */
  OccurrenceDuration = 11,
  /** TQ-12 Total Occurrences (NM). In 2.3.1 to 2.6 only. */
  TotalOccurrences = 12,
}
