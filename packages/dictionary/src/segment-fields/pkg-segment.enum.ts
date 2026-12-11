/**
 * Field positions of the PKG segment (Item Packaging), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum PKGSegment {
  /** PKG-1 Set Id - PKG (SI). */
  SetID = 1,
  /** PKG-2 Packaging Units (CWE). */
  PackagingUnits = 2,
  /** PKG-3 Default Order Unit Of Measure Indicator (CNE). */
  DefaultOrderUnitOfMeasureIndicator = 3,
  /** PKG-4 Package Quantity (NM). */
  PackageQuantity = 4,
  /** PKG-5 Price (CP). */
  Price = 5,
  /** PKG-6 Future Item Price (CP). */
  FutureItemPrice = 6,
  /** PKG-7 Future Item Price Effective Date (DTM). */
  FutureItemPriceEffectiveDate = 7,
  /** PKG-8 Global Trade Item Number (CWE). In 2.8 to 2.9 only. */
  GlobalTradeItemNumber = 8,
  /** PKG-9 Contract Price (MO). In 2.9 only. */
  ContractPrice = 9,
  /** PKG-10 Quantity of Each (NM). In 2.9 only. */
  QuantityOfEach = 10,
  /** PKG-11 Vendor Catalog Number (EI). In 2.9 only. */
  VendorCatalogNumber = 11,
}
