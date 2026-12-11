/**
 * Component positions of the CP data type (Composite Price), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CPType {
  /** CP-1 Price (MO). */
  Price = 1,
  /** CP-2 Price Type (ID). */
  PriceType = 2,
  /** CP-3 From Value (NM). */
  FromValue = 3,
  /** CP-4 To Value (NM). */
  ToValue = 4,
  /** CP-5 Range Units (CWE). */
  RangeUnits = 5,
  /** CP-6 Range Type (ID). */
  RangeType = 6,
}
