/**
 * Field positions of the LCC segment (Location Charge Code), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum LCCSegment {
  /** LCC-1 Primary Key Value - LCC (PL). */
  PrimaryKeyValueLCC = 1,
  /** LCC-2 Location Department (CWE). */
  LocationDepartment = 2,
  /** LCC-3 Accommodation Type (CWE). */
  AccommodationType = 3,
  /** LCC-4 Charge Code (CWE). */
  ChargeCode = 4,
}
