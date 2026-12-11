/**
 * Field positions of the CDO segment, every version together.
 * Defined in 2.8 to 2.9.
 */
export enum CDOSegment {
  /** CDO-1 Set ID - CDO (SI). */
  SetID = 1,
  /** CDO-2 Action Code (ID). */
  ActionCode = 2,
  /** CDO-3 Cumulative Dosage Limit (CQ). */
  CumulativeDosageLimit = 3,
  /** CDO-4 Cumulative Dosage Limit Time Interval (CQ). */
  CumulativeDosageLimitTimeInterval = 4,
}
