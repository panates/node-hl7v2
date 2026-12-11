/**
 * Field positions of the BLG segment (Billing), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum BLGSegment {
  /** BLG-1 When to Charge (CCD). */
  WhenToCharge = 1,
  /** BLG-2 Charge Type (ID). */
  ChargeType = 2,
  /** BLG-3 Account ID (CX). */
  AccountID = 3,
  /** BLG-4 Charge Type Reason (CWE). In 2.5 to 2.9 only. */
  ChargeTypeReason = 4,
}
