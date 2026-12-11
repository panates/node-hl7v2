/**
 * Component positions of the RMC data type (Room Coverage), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum RMCType {
  /** RMC-1 Room Type (CWE). */
  RoomType = 1,
  /** RMC-2 Amount Type (CWE). */
  AmountType = 2,
  /** RMC-3 Coverage Amount (NM). In 2.3.1 to 2.6 only. */
  CoverageAmount = 3,
  /** RMC-4 Money or Percentage (MOP). In 2.5 to 2.9 only. */
  MoneyOrPercentage = 4,
}
