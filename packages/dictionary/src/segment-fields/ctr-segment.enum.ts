/**
 * Field positions of the CTR segment, every version together.
 * Defined in 2.9.
 */
export enum CTRSegment {
  /** CTR-1 Contract Identifier (EI). */
  ContractIdentifier = 1,
  /** CTR-2 Contract Description (ST). */
  ContractDescription = 2,
  /** CTR-3 Contract Status (CWE). */
  ContractStatus = 3,
  /** CTR-4 Effective Date (DTM). */
  EffectiveDate = 4,
  /** CTR-5 Expiration Date (DTM). */
  ExpirationDate = 5,
  /** CTR-6 Contract Owner Name (XPN). */
  ContractOwnerName = 6,
  /** CTR-7 Contract Originator Name (XPN). */
  ContractOriginatorName = 7,
  /** CTR-8 Supplier Type (CWE). */
  SupplierType = 8,
  /** CTR-9 Contract Type (CWE). */
  ContractType = 9,
  /** CTR-10 Free On Board Freight Terms (CNE). */
  FreeOnBoardFreightTerms = 10,
  /** CTR-11 Price Protection Date (DTM). */
  PriceProtectionDate = 11,
  /** CTR-12 Fixed Price Contract Indicator (CNE). */
  FixedPriceContractIndicator = 12,
  /** CTR-13 Group Purchasing Organization (XON). */
  GroupPurchasingOrganization = 13,
  /** CTR-14 Maximum Markup (MOP). */
  MaximumMarkup = 14,
  /** CTR-15 Actual Markup (MOP). */
  ActualMarkup = 15,
  /** CTR-16 Corporation (XON). */
  Corporation = 16,
  /** CTR-17 Parent of Corporation (XON). */
  ParentOfCorporation = 17,
  /** CTR-18 Pricing Tier Level (CWE). */
  PricingTierLevel = 18,
  /** CTR-19 Contract Priority (ST). */
  ContractPriority = 19,
  /** CTR-20 Class of Trade (CWE). */
  ClassOfTrade = 20,
  /** CTR-21 Associated Contract ID (EI). */
  AssociatedContractID = 21,
}
