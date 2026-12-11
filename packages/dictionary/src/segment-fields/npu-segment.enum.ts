/**
 * Field positions of the NPU segment (Bed Status Update), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum NPUSegment {
  /** NPU-1 Bed Location (PL). */
  BedLocation = 1,
  /** NPU-2 Bed Status (CWE). */
  BedStatus = 2,
}
