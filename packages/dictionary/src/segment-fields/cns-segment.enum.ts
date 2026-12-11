/**
 * Field positions of the CNS segment (Clear Notification), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum CNSSegment {
  /** CNS-1 Starting Notification Reference Number (NM). */
  StartingNotificationReferenceNumber = 1,
  /** CNS-2 Ending Notification Reference Number (NM). */
  EndingNotificationReferenceNumber = 2,
  /** CNS-3 Starting Notification Date/Time (DTM). */
  StartingNotificationDateTime = 3,
  /** CNS-4 Ending Notification Date/Time (DTM). */
  EndingNotificationDateTime = 4,
  /** CNS-5 Starting Notification Code (CWE). */
  StartingNotificationCode = 5,
  /** CNS-6 Ending Notification Code (CWE). */
  EndingNotificationCode = 6,
}
