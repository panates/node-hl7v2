/**
 * Field positions of the AIS segment (Appointment Information), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum AISSegment {
  /** AIS-1 Set ID - AIS (SI). */
  SetID = 1,
  /** AIS-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** AIS-3 Universal Service Identifier (CWE). */
  UniversalServiceIdentifier = 3,
  /** AIS-4 Start Date/Time (DTM). */
  StartDateTime = 4,
  /** AIS-5 Start Date/Time Offset (NM). */
  StartDateTimeOffset = 5,
  /** AIS-6 Start Date/Time Offset Units (CNE). */
  StartDateTimeOffsetUnits = 6,
  /** AIS-7 Duration (NM). */
  Duration = 7,
  /** AIS-8 Duration Units (CNE). */
  DurationUnits = 8,
  /** AIS-9 Allow Substitution Code (CWE). */
  AllowSubstitutionCode = 9,
  /** AIS-10 Filler Status Code (CWE). */
  FillerStatusCode = 10,
  /** AIS-11 Placer Supplemental Service Information (CWE). In 2.4 to 2.9 only. */
  PlacerSupplementalServiceInformation = 11,
  /** AIS-12 Filler Supplemental Service Information (CWE). In 2.4 to 2.9 only. */
  FillerSupplementalServiceInformation = 12,
}
