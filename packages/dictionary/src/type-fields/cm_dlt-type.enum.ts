/**
 * Component positions of the CM_DLT data type (Delta Check), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_DLTType {
  /** CM_DLT-1 Range (CM_RANGE). */
  Range = 1,
  /** CM_DLT-2 numeric threshold (NM). */
  NumericThreshold = 2,
  /** CM_DLT-3 change (ST). */
  Change = 3,
  /** CM_DLT-4 length of time-days (NM). */
  LengthOfTimeDays = 4,
}
