/**
 * Component positions of the PL data type (Person Location), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PLType {
  /** PL-1 Point of Care (HD). */
  PointOfCare = 1,
  /** PL-2 Room (HD). */
  Room = 2,
  /** PL-3 Bed (HD). */
  Bed = 3,
  /** PL-4 Facility (HD). */
  Facility = 4,
  /** PL-5 Location Status (IS). */
  LocationStatus = 5,
  /** PL-6 Person Location Type (IS). */
  PersonLocationType = 6,
  /** PL-7 Building (HD). */
  Building = 7,
  /** PL-8 Floor (HD). */
  Floor = 8,
  /** PL-9 Location Description (ST). */
  LocationDescription = 9,
  /** PL-10 Comprehensive Location Identifier (EI). In 2.5 to 2.9 only. */
  ComprehensiveLocationIdentifier = 10,
  /** PL-11 Assigning Authority for Location (HD). In 2.5 to 2.9 only. */
  AssigningAuthorityForLocation = 11,
}
