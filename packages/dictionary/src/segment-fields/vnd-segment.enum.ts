/**
 * Field positions of the VND segment (Purchasing Vendor), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum VNDSegment {
  /** VND-1 Set Id - VND (SI). */
  SetID = 1,
  /** VND-2 Vendor Identifier (EI). */
  VendorIdentifier = 2,
  /** VND-3 Vendor Name (ST). */
  VendorName = 3,
  /** VND-4 Vendor Catalog Number (EI). */
  VendorCatalogNumber = 4,
  /** VND-5 Primary Vendor Indicator (CNE). */
  PrimaryVendorIndicator = 5,
  /** VND-6 Corporation (EI). In 2.9 only. */
  Corporation = 6,
  /** VND-7 Primary Contact (XCN). In 2.9 only. */
  PrimaryContact = 7,
  /** VND-8 Contract Adjustment (MOP). In 2.9 only. */
  ContractAdjustment = 8,
  /** VND-9 Associated Contract ID (EI). In 2.9 only. */
  AssociatedContractID = 9,
  /** VND-10 Class of Trade (ST). In 2.9 only. */
  ClassOfTrade = 10,
  /** VND-11 Pricing Tier Level (CWE). In 2.9 only. */
  PricingTierLevel = 11,
}
