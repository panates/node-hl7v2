/**
 * Field positions of the AIL segment (Appointment Information - Location Resource), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum AILSegment {
  /** AIL-1 Set ID - AIL (SI). */
  SetID = 1,
  /** AIL-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** AIL-3 Location Resource ID (PL). */
  LocationResourceID = 3,
  /** AIL-4 Location Type - AIL (CWE). */
  LocationTypeAIL = 4,
  /** AIL-5 Location Group (CWE). */
  LocationGroup = 5,
  /** AIL-6 Start Date/Time (DTM). */
  StartDateTime = 6,
  /** AIL-7 Start Date/Time Offset (NM). */
  StartDateTimeOffset = 7,
  /** AIL-8 Start Date/Time Offset Units (CNE). */
  StartDateTimeOffsetUnits = 8,
  /** AIL-9 Duration (NM). */
  Duration = 9,
  /** AIL-10 Duration Units (CNE). */
  DurationUnits = 10,
  /** AIL-11 Allow Substitution Code (CWE). */
  AllowSubstitutionCode = 11,
  /** AIL-12 Filler Status Code (CWE). */
  FillerStatusCode = 12,
}
