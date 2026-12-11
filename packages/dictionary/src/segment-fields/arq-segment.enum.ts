/**
 * Field positions of the ARQ segment (Appointment Request), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum ARQSegment {
  /** ARQ-1 Placer Appointment ID (EI). */
  PlacerAppointmentID = 1,
  /** ARQ-2 Filler Appointment ID (EI). */
  FillerAppointmentID = 2,
  /** ARQ-3 Occurrence Number (NM). */
  OccurrenceNumber = 3,
  /** ARQ-4 Placer Order Group Number (EI). */
  PlacerGroupNumber = 4,
  /** ARQ-5 Schedule ID (CWE). */
  ScheduleID = 5,
  /** ARQ-6 Request Event Reason (CWE). */
  RequestEventReason = 6,
  /** ARQ-7 Appointment Reason (CWE). */
  AppointmentReason = 7,
  /** ARQ-8 Appointment Type (CWE). */
  AppointmentType = 8,
  /** ARQ-9 Appointment Duration (NM). */
  AppointmentDuration = 9,
  /** ARQ-10 Appointment Duration Units (CNE). */
  AppointmentDurationUnits = 10,
  /** ARQ-11 Requested Start Date/Time Range (DR). */
  RequestedStartDateTimeRange = 11,
  /** ARQ-12 Priority-ARQ (ST). */
  PriorityARQ = 12,
  /** ARQ-13 Repeating Interval (RI). */
  RepeatingInterval = 13,
  /** ARQ-14 Repeating Interval Duration (ST). */
  RepeatingIntervalDuration = 14,
  /** ARQ-15 Placer Contact Person (XCN). */
  PlacerContactPerson = 15,
  /** ARQ-16 Placer Contact Phone Number (XTN). */
  PlacerContactPhoneNumber = 16,
  /** ARQ-17 Placer Contact Address (XAD). */
  PlacerContactAddress = 17,
  /** ARQ-18 Placer Contact Location (PL). */
  PlacerContactLocation = 18,
  /** ARQ-19 Entered By Person (XCN). */
  EnteredByPerson = 19,
  /** ARQ-20 Entered By Phone Number (XTN). */
  EnteredByPhoneNumber = 20,
  /** ARQ-21 Entered By Location (PL). */
  EnteredByLocation = 21,
  /** ARQ-22 Parent Placer Appointment ID (EI). */
  ParentPlacerAppointmentID = 22,
  /** ARQ-23 Parent Filler Appointment ID (EI). */
  ParentFillerAppointmentID = 23,
  /** ARQ-24 Placer Order Number (EI). In 2.4 to 2.9 only. */
  PlacerOrderNumber = 24,
  /** ARQ-25 Filler Order Number (EI). In 2.4 to 2.9 only. */
  FillerOrderNumber = 25,
  /** ARQ-26 Alternate Placer Order Group Number (EIP). In 2.9 only. */
  AlternatePlacerOrderGroupNumber = 26,
}
