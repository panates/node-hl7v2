/**
 * Field positions of the OH4 segment, every version together.
 * Defined in 2.9.
 */
export enum OH4Segment {
  /** OH4-1 Set ID (SI). */
  SetID = 1,
  /** OH4-2 Action Code (ID). */
  ActionCode = 2,
  /** OH4-3 Combat Zone Start Date (DT). */
  CombatZoneStartDate = 3,
  /** OH4-4 Combat Zone End Date (DT). */
  CombatZoneEndDate = 4,
  /** OH4-5 Entered Date (DT). */
  EnteredDate = 5,
  /** OH4-6 Combat Zone Unique Identifier (EI). */
  CombatZoneUniqueIdentifier = 6,
}
