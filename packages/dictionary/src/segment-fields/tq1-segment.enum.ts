/**
 * Field positions of the TQ1 segment (Timing/Quantity), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum TQ1Segment {
  /** TQ1-1 Set ID - TQ1 (SI). */
  SetID = 1,
  /** TQ1-2 Quantity (CQ). */
  Quantity = 2,
  /** TQ1-3 Repeat Pattern (RPT). */
  RepeatPattern = 3,
  /** TQ1-4 Explicit Time (TM). */
  ExplicitTime = 4,
  /** TQ1-5 Relative Time and Units (CQ). */
  RelativeTimeAndUnits = 5,
  /** TQ1-6 Service Duration (CQ). */
  ServiceDuration = 6,
  /** TQ1-7 Start date/time (DTM). */
  StartDateTime = 7,
  /** TQ1-8 End date/time (DTM). */
  EndDateTime = 8,
  /** TQ1-9 Priority (CWE). */
  Priority = 9,
  /** TQ1-10 Condition text (TX). */
  ConditionText = 10,
  /** TQ1-11 Text instruction (TX). */
  TextInstruction = 11,
  /** TQ1-12 Conjunction (ID). */
  Conjunction = 12,
  /** TQ1-13 Occurrence duration (CQ). */
  OccurrenceDuration = 13,
  /** TQ1-14 Total occurrences (NM). */
  TotalOccurrences = 14,
}
