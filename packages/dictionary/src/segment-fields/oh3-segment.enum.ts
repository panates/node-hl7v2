/**
 * Field positions of the OH3 segment, every version together.
 * Defined in 2.9.
 */
export enum OH3Segment {
  /** OH3-1 Set ID (SI). */
  SetID = 1,
  /** OH3-2 Action Code (ID). */
  ActionCode = 2,
  /** OH3-3 Occupation (CWE). */
  Occupation = 3,
  /** OH3-4 Industry (CWE). */
  Industry = 4,
  /** OH3-5 Usual Occupation Duration (years) (NM). */
  UsualOccupationDurationYears = 5,
  /** OH3-6 Start year (DT). */
  StartYear = 6,
  /** OH3-7 Entered Date (DT). */
  EnteredDate = 7,
  /** OH3-8 Work Unique Identifier (EI). */
  WorkUniqueIdentifier = 8,
}
