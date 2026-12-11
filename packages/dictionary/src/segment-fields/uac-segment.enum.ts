/**
 * Field positions of the UAC segment (User Authentication Credential Segment), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum UACSegment {
  /** UAC-1 User Authentication Credential Type Code (CWE). */
  UserAuthenticationCredentialTypeCode = 1,
  /** UAC-2 User Authentication Credential (ED). */
  UserAuthenticationCredential = 2,
}
