/**
 * Component positions of the MOP data type (Money or Percentage), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum MOPType {
  /** MOP-1 Money or Percentage Indicator (ID). */
  MoneyOrPercentageIndicator = 1,
  /** MOP-2 Money or Percentage Quantity (NM). */
  MoneyOrPercentageQuantity = 2,
  /** MOP-3 Monetary Denomination (ID). In 2.5 to 2.9 only. */
  MonetaryDenomination = 3,
}
