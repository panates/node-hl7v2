/**
 * Component positions of the CM_ABS_RANGE data type (Absolute Range), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_ABS_RANGEType {
  /** CM_ABS_RANGE-1 Range (CM_RANGE). */
  Range = 1,
  /** CM_ABS_RANGE-2 Numeric Change (NM). */
  NumericChange = 2,
  /** CM_ABS_RANGE-3 Percent per Change (NM). */
  PercentPerChange = 3,
  /** CM_ABS_RANGE-4 Days (NM). */
  Days = 4,
}
