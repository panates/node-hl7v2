/**
 * Field positions of the BLC segment (Blood Code), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum BLCSegment {
  /** BLC-1 Blood Product Code (CWE). */
  BloodProductCode = 1,
  /** BLC-2 Blood Amount (CQ). */
  BloodAmount = 2,
}
