/**
 * Field positions of the ECD segment (Equipment Command), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum ECDSegment {
  /** ECD-1 Reference Command Number (NM). */
  ReferenceCommandNumber = 1,
  /** ECD-2 Remote Control Command (CWE). */
  RemoteControlCommand = 2,
  /** ECD-3 Response Required (ID). */
  ResponseRequired = 3,
  /** ECD-4 Requested Completion Time (TQ). In 2.4 to 2.6 only. */
  RequestedCompletionTime = 4,
  /** ECD-5 Parameters (TX). */
  Parameters = 5,
}
