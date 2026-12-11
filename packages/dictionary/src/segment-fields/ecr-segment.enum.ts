/**
 * Field positions of the ECR segment (Equipment Command Response), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum ECRSegment {
  /** ECR-1 Command Response (CWE). */
  CommandResponse = 1,
  /** ECR-2 Date/Time Completed (DTM). */
  DateTimeCompleted = 2,
  /** ECR-3 Command Response Parameters (TX). */
  CommandResponseParameters = 3,
}
