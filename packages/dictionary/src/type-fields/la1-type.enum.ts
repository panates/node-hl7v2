/**
 * Component positions of the LA1 data type (Location with Address Variation 1), every version together.
 * Defined in 2.3.1 to 2.7.1.
 */
export enum LA1Type {
  /** LA1-1 Point of Care (IS). */
  PointOfCare = 1,
  /** LA1-2 Room (IS). */
  Room = 2,
  /** LA1-3 Bed (IS). */
  Bed = 3,
  /** LA1-4 Facility (HD). */
  Facility = 4,
  /** LA1-5 Location Status (IS). */
  LocationStatus = 5,
  /** LA1-6 Patient Location Type (IS). */
  PatientLocationType = 6,
  /** LA1-7 Building (IS). */
  Building = 7,
  /** LA1-8 Floor (IS). */
  Floor = 8,
  /** LA1-9 Address (AD). */
  Address = 9,
}
