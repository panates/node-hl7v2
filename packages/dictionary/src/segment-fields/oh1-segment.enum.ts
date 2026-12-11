/**
 * Field positions of the OH1 segment, every version together.
 * Defined in 2.9.
 */
export enum OH1Segment {
  /** OH1-1 Set ID (SI). */
  SetID = 1,
  /** OH1-2 Action Code (ID). */
  ActionCode = 2,
  /** OH1-3 Employment Status (CWE). */
  EmploymentStatus = 3,
  /** OH1-4 Employment Status Start Date (DT). */
  EmploymentStatusStartDate = 4,
  /** OH1-5 Employment Status End Date (DT). */
  EmploymentStatusEndDate = 5,
  /** OH1-6 Entered Date (DT). */
  EnteredDate = 6,
  /** OH1-7 Employment Status Unique Identifier (EI). */
  EmploymentStatusUniqueIdentifier = 7,
}
