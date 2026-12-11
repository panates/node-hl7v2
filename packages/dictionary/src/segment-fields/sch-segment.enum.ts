/**
 * Field positions of the SCH segment (Scheduling Activity Information), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum SCHSegment {
  /** SCH-1 Placer Appointment ID (EI). */
  PlacerAppointmentID = 1,
  /** SCH-2 Filler Appointment ID (EI). */
  FillerAppointmentID = 2,
  /** SCH-3 Occurrence Number (NM). */
  OccurrenceNumber = 3,
  /** SCH-4 Placer Order Group Number (EI). */
  PlacerGroupNumber = 4,
  /** SCH-5 Schedule ID (CWE). */
  ScheduleID = 5,
  /** SCH-6 Event Reason (CWE). */
  EventReason = 6,
  /** SCH-7 Appointment Reason (CWE). */
  AppointmentReason = 7,
  /** SCH-8 Appointment Type (CWE). */
  AppointmentType = 8,
  /** SCH-9 Appointment Duration (NM). In 2.3 to 2.6 only. */
  AppointmentDuration = 9,
  /** SCH-10 Appointment Duration Units (CNE). */
  AppointmentDurationUnits = 10,
  /** SCH-11 Appointment Timing Quantity (TQ). In 2.3 to 2.6 only. */
  AppointmentTimingQuantity = 11,
  /** SCH-12 Placer Contact Person (XCN). */
  PlacerContactPerson = 12,
  /** SCH-13 Placer Contact Phone Number (XTN). */
  PlacerContactPhoneNumber = 13,
  /** SCH-14 Placer Contact Address (XAD). */
  PlacerContactAddress = 14,
  /** SCH-15 Placer Contact Location (PL). */
  PlacerContactLocation = 15,
  /** SCH-16 Filler Contact Person (XCN). */
  FillerContactPerson = 16,
  /** SCH-17 Filler Contact Phone Number (XTN). */
  FillerContactPhoneNumber = 17,
  /** SCH-18 Filler Contact Address (XAD). */
  FillerContactAddress = 18,
  /** SCH-19 Filler Contact Location (PL). */
  FillerContactLocation = 19,
  /** SCH-20 Entered By Person (XCN). */
  EnteredByPerson = 20,
  /** SCH-21 Entered By Phone Number (XTN). */
  EnteredByPhoneNumber = 21,
  /** SCH-22 Entered By Location (PL). */
  EnteredByLocation = 22,
  /** SCH-23 Parent Placer Appointment ID (EI). */
  ParentPlacerAppointmentID = 23,
  /** SCH-24 Parent Filler Appointment ID (EI). */
  ParentFillerAppointmentID = 24,
  /** SCH-25 Filler Status Code (CWE). */
  FillerStatusCode = 25,
  /** SCH-26 Placer Order Number (EI). In 2.4 to 2.9 only. */
  PlacerOrderNumber = 26,
  /** SCH-27 Filler Order Number (EI). In 2.4 to 2.9 only. */
  FillerOrderNumber = 27,
  /** SCH-28 Alternate Placer Order Group Number (EIP). In 2.9 only. */
  AlternatePlacerOrderGroupNumber = 28,
}
