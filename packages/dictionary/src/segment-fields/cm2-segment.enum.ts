/**
 * Field positions of the CM2 segment (Clinical Study Schedule Master), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CM2Segment {
  /** CM2-1 Set ID- CM2 (SI). */
  SetID = 1,
  /** CM2-2 Scheduled Time Point (CWE). */
  ScheduledTimePoint = 2,
  /** CM2-3 Description of Time Point (ST). */
  DescriptionOfTimePoint = 3,
  /** CM2-4 Events Scheduled This Time Point (CWE). */
  EventsScheduledThisTimePoint = 4,
}
