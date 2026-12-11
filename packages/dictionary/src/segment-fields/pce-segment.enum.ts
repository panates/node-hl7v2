/**
 * Field positions of the PCE segment (Patient Charge Cost Center Exceptions), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum PCESegment {
  /** PCE-1 Set ID - PCE (SI). */
  SetID = 1,
  /** PCE-2 Cost Center Account Number (CX). */
  CostCenterAccountNumber = 2,
  /** PCE-3 Transaction Code (CWE). */
  TransactionCode = 3,
  /** PCE-4 Transaction Amount - Unit (CP). */
  TransactionAmountUnit = 4,
}
