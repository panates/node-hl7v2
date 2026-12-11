/**
 * Field positions of the AIG segment (Appointment Information - General Resource), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum AIGSegment {
  /** AIG-1 Set ID - AIG (SI). */
  SetID = 1,
  /** AIG-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** AIG-3 Resource ID (CWE). */
  ResourceID = 3,
  /** AIG-4 Resource Type (CWE). */
  ResourceType = 4,
  /** AIG-5 Resource Group (CWE). */
  ResourceGroup = 5,
  /** AIG-6 Resource Quantity (NM). */
  ResourceQuantity = 6,
  /** AIG-7 Resource Quantity Units (CNE). */
  ResourceQuantityUnits = 7,
  /** AIG-8 Start Date/Time (DTM). */
  StartDateTime = 8,
  /** AIG-9 Start Date/Time Offset (NM). */
  StartDateTimeOffset = 9,
  /** AIG-10 Start Date/Time Offset Units (CNE). */
  StartDateTimeOffsetUnits = 10,
  /** AIG-11 Duration (NM). */
  Duration = 11,
  /** AIG-12 Duration Units (CNE). */
  DurationUnits = 12,
  /** AIG-13 Allow Substitution Code (CWE). */
  AllowSubstitutionCode = 13,
  /** AIG-14 Filler Status Code (CWE). */
  FillerStatusCode = 14,
}
