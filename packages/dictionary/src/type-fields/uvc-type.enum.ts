/**
 * Component positions of the UVC data type (UB Value Code and Amount), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum UVCType {
  /** UVC-1 Value Code (CWE). */
  ValueCode = 1,
  /** UVC-2 Value Amount (MO). */
  ValueAmount = 2,
  /** UVC-3 Non-Monetary Value Amount / Quantity (NM). In 2.7 to 2.9 only. */
  NonMonetaryValueAmountQuantity = 3,
  /** UVC-4 Non-Monetary Value Amount / Units (CWE). In 2.7 to 2.9 only. */
  NonMonetaryValueAmountUnits = 4,
}
