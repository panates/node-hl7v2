/**
 * Field positions of the EQU segment (Equipment Detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum EQUSegment {
  /** EQU-1 Equipment Instance Identifier (EI). */
  EquipmentInstanceIdentifier = 1,
  /** EQU-2 Event Date/Time (DTM). */
  EventDateTime = 2,
  /** EQU-3 Equipment State (CWE). */
  EquipmentState = 3,
  /** EQU-4 Local/Remote Control State (CWE). */
  LocalRemoteControlState = 4,
  /** EQU-5 Alert Level (CWE). */
  AlertLevel = 5,
  /** EQU-6 Expected date/time of the next status change (DTM). In 2.9 only. */
  ExpectedDateTimeOfTheNextStatusChange = 6,
}
