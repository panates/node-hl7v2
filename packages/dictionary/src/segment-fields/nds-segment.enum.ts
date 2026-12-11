/**
 * Field positions of the NDS segment (Notification Detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum NDSSegment {
  /** NDS-1 Notification Reference Number (NM). */
  NotificationReferenceNumber = 1,
  /** NDS-2 Notification Date/Time (DTM). */
  NotificationDateTime = 2,
  /** NDS-3 Notification Alert Severity (CWE). */
  NotificationAlertSeverity = 3,
  /** NDS-4 Notification Code (CWE). */
  NotificationCode = 4,
}
