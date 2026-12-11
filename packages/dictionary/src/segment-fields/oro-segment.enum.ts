/**
 * Field positions of the ORO segment (Order other), every version together.
 * Defined in 2.1.
 */
export enum OROSegment {
  /** ORO-1 ORDER ITEM ID (CE). */
  OrderItemId = 1,
  /** ORO-2 SUBSTITUTE ALLOWED (ID). */
  SubstituteAllowed = 2,
  /** ORO-3 RESULTS COPIES TO (CN). */
  ResultsCopiesTo = 3,
  /** ORO-4 STOCK LOCATION (ID). */
  StockLocation = 4,
}
