/**
 * Component positions of the PTA data type (Policy Type and Amount), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum PTAType {
  /** PTA-1 Policy Type (CWE). */
  PolicyType = 1,
  /** PTA-2 Amount Class (CWE). */
  AmountClass = 2,
  /** PTA-3 Money or Percentage Quantity (NM). In 2.3.1 to 2.6 only. */
  MoneyOrPercentageQuantity = 3,
  /** PTA-4 Money or Percentage (MOP). In 2.5 to 2.9 only. */
  MoneyOrPercentage = 4,
}
