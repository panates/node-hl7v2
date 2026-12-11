/**
 * Field positions of the OVR segment (Override Segment), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum OVRSegment {
  /** OVR-1 Business Rule Override Type (CWE). */
  BusinessRuleOverrideType = 1,
  /** OVR-2 Business Rule Override Code (CWE). */
  BusinessRuleOverrideCode = 2,
  /** OVR-3 Override Comments (TX). */
  OverrideComments = 3,
  /** OVR-4 Override Entered By (XCN). */
  OverrideEnteredBy = 4,
  /** OVR-5 Override Authorized By (XCN). */
  OverrideAuthorizedBy = 5,
}
