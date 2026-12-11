/**
 * Component positions of the NDL data type (Name with Date and Location), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum NDLType {
  /** NDL-1 Name (CNN). */
  Name = 1,
  /** NDL-2 Start Date/Time (DTM). */
  StartDateTime = 2,
  /** NDL-3 End Date/Time (DTM). */
  EndDateTime = 3,
  /** NDL-4 Point of Care (IS). */
  PointOfCare = 4,
  /** NDL-5 Room (IS). */
  Room = 5,
  /** NDL-6 Bed (IS). */
  Bed = 6,
  /** NDL-7 Facility (HD). */
  Facility = 7,
  /** NDL-8 Location Status (IS). */
  LocationStatus = 8,
  /** NDL-9 Patient Location Type (IS). */
  PatientLocationType = 9,
  /** NDL-10 Building (IS). */
  Building = 10,
  /** NDL-11 Floor (IS). */
  Floor = 11,
}
