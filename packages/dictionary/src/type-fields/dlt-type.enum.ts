/**
 * Component positions of the DLT data type (Delta), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum DLTType {
  /** DLT-1 Normal Range (NR). */
  NormalRange = 1,
  /** DLT-2 Numeric Threshold (NM). */
  NumericThreshold = 2,
  /** DLT-3 Change Computation (ID). */
  ChangeComputation = 3,
  /** DLT-4 Days Retained (NM). */
  DaysRetained = 4,
}
