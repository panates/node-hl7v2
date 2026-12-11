/**
 * Field positions of the NSC segment (Application Status Change), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum NSCSegment {
  /** NSC-1 Application Change Type (CWE). */
  ApplicationChangeType = 1,
  /** NSC-2 Current CPU (ST). */
  CurrentCPU = 2,
  /** NSC-3 Current Fileserver (ST). */
  CurrentFileserver = 3,
  /** NSC-4 Current Application (HD). */
  CurrentApplication = 4,
  /** NSC-5 Current Facility (HD). */
  CurrentFacility = 5,
  /** NSC-6 New CPU (ST). */
  NewCPU = 6,
  /** NSC-7 New Fileserver (ST). */
  NewFileserver = 7,
  /** NSC-8 New Application (HD). */
  NewApplication = 8,
  /** NSC-9 New Facility (HD). In 2.1 to 2.2, 2.3.1 to 2.9 only. */
  NewFacility = 9,
}
