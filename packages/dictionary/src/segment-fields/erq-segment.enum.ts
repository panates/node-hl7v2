/**
 * Field positions of the ERQ segment (Event replay query), every version together.
 * Defined in 2.3 to 2.5.1.
 */
export enum ERQSegment {
  /** ERQ-1 Query Tag (ST). */
  QueryTag = 1,
  /** ERQ-2 Event Identifier (CE). */
  EventIdentifier = 2,
  /** ERQ-3 Input Parameter List (QIP). */
  InputParameterList = 3,
}
