/**
 * Field positions of the LDP segment (Location Department), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum LDPSegment {
  /** LDP-1 Primary Key Value - LDP (PL). */
  PrimaryKeyValueLDP = 1,
  /** LDP-2 Location Department (CWE). */
  LocationDepartment = 2,
  /** LDP-3 Location Service (CWE). */
  LocationService = 3,
  /** LDP-4 Specialty Type (CWE). */
  SpecialtyType = 4,
  /** LDP-5 Valid Patient Classes (CWE). */
  ValidPatientClasses = 5,
  /** LDP-6 Active/Inactive Flag (ID). */
  ActiveInactiveFlag = 6,
  /** LDP-7 Activation Date - LDP (DTM). */
  ActivationDateLDP = 7,
  /** LDP-8 Inactivation Date - LDP (DTM). */
  InactivationDateLDP = 8,
  /** LDP-9 Inactivated Reason (ST). */
  InactivatedReason = 9,
  /** LDP-10 Visiting Hours (VH). */
  VisitingHours = 10,
  /** LDP-11 Contact Phone (XTN). */
  ContactPhone = 11,
  /** LDP-12 Location Cost Center (CWE). In 2.4 to 2.9 only. */
  LocationCostCenter = 12,
}
