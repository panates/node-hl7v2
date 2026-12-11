/**
 * Field positions of the AIP segment (Appointment Information - Personnel Resource), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum AIPSegment {
  /** AIP-1 Set ID - AIP (SI). */
  SetID = 1,
  /** AIP-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** AIP-3 Personnel Resource ID (XCN). */
  PersonnelResourceID = 3,
  /** AIP-4 Resource Type (CWE). */
  ResourceType = 4,
  /** AIP-5 Resource Group (CWE). */
  ResourceGroup = 5,
  /** AIP-6 Start Date/Time (DTM). */
  StartDateTime = 6,
  /** AIP-7 Start Date/Time Offset (NM). */
  StartDateTimeOffset = 7,
  /** AIP-8 Start Date/Time Offset Units (CNE). */
  StartDateTimeOffsetUnits = 8,
  /** AIP-9 Duration (NM). */
  Duration = 9,
  /** AIP-10 Duration Units (CNE). */
  DurationUnits = 10,
  /** AIP-11 Allow Substitution Code (CWE). */
  AllowSubstitutionCode = 11,
  /** AIP-12 Filler Status Code (CWE). */
  FillerStatusCode = 12,
}
