/**
 * Field positions of the LOC segment (Location Identification), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum LOCSegment {
  /** LOC-1 Primary Key Value - LOC (PL). */
  PrimaryKeyValueLOC = 1,
  /** LOC-2 Location Description (ST). */
  LocationDescription = 2,
  /** LOC-3 Location Type - LOC (CWE). */
  LocationTypeLOC = 3,
  /** LOC-4 Organization Name - LOC (XON). */
  OrganizationNameLOC = 4,
  /** LOC-5 Location Address (XAD). */
  LocationAddress = 5,
  /** LOC-6 Location Phone (XTN). */
  LocationPhone = 6,
  /** LOC-7 License Number (CWE). */
  LicenseNumber = 7,
  /** LOC-8 Location Equipment (CWE). */
  LocationEquipment = 8,
  /** LOC-9 Location Service Code (CWE). In 2.4 to 2.9 only. */
  LocationServiceCode = 9,
}
