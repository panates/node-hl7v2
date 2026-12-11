/**
 * Field positions of the ITM segment (Material Item), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum ITMSegment {
  /** ITM-1 Item Identifier (EI). */
  ItemIdentifier = 1,
  /** ITM-2 Item Description (ST). */
  ItemDescription = 2,
  /** ITM-3 Item Status (CWE). */
  ItemStatus = 3,
  /** ITM-4 Item Type (CWE). */
  ItemType = 4,
  /** ITM-5 Item Category (CWE). */
  ItemCategory = 5,
  /** ITM-6 Subject to Expiration Indicator (CNE). */
  SubjectToExpirationIndicator = 6,
  /** ITM-7 Manufacturer Identifier (EI). */
  ManufacturerIdentifier = 7,
  /** ITM-8 Manufacturer Name (ST). */
  ManufacturerName = 8,
  /** ITM-9 Manufacturer Catalog Number (ST). */
  ManufacturerCatalogNumber = 9,
  /** ITM-10 Manufacturer Labeler Identification Code (CWE). */
  ManufacturerLabelerIdentificationCode = 10,
  /** ITM-11 Patient Chargeable Indicator (CNE). */
  PatientChargeableIndicator = 11,
  /** ITM-12 Transaction Code (CWE). */
  TransactionCode = 12,
  /** ITM-13 Transaction Amount - Unit (CP). */
  TransactionAmountUnit = 13,
  /** ITM-14 Stocked Item Indicator (CNE). */
  StockedItemIndicator = 14,
  /** ITM-15 Supply Risk Codes (CWE). */
  SupplyRiskCodes = 15,
  /** ITM-16 Approving Regulatory Agency (XON). */
  ApprovingRegulatoryAgency = 16,
  /** ITM-17 Latex Indicator (CNE). */
  LatexIndicator = 17,
  /** ITM-18 Ruling Act (CWE). */
  RulingAct = 18,
  /** ITM-19 Item Natural Account Code (CWE). */
  ItemNaturalAccountCode = 19,
  /** ITM-20 Approved To Buy Quantity (NM). */
  ApprovedToBuyQuantity = 20,
  /** ITM-21 Approved To Buy Price (MO). */
  ApprovedToBuyPrice = 21,
  /** ITM-22 Taxable Item Indicator (CNE). */
  TaxableItemIndicator = 22,
  /** ITM-23 Freight Charge Indicator (CNE). */
  FreightChargeIndicator = 23,
  /** ITM-24 Item Set Indicator (CNE). */
  ItemSetIndicator = 24,
  /** ITM-25 Item Set Identifier (EI). */
  ItemSetIdentifier = 25,
  /** ITM-26 Track Department Usage Indicator (CNE). */
  TrackDepartmentUsageIndicator = 26,
  /** ITM-27 Procedure Code (CNE). */
  ProcedureCode = 27,
  /** ITM-28 Procedure Code Modifier (CNE). */
  ProcedureCodeModifier = 28,
  /** ITM-29 Special Handling Code (CWE). */
  SpecialHandlingCode = 29,
  /** ITM-30 Hazardous Indicator (CNE). In 2.8 to 2.9 only. */
  HazardousIndicator = 30,
  /** ITM-31 Sterile Indicator (CNE). In 2.8 to 2.9 only. */
  SterileIndicator = 31,
  /** ITM-32 Material Data Safety Sheet Number (EI). In 2.8 to 2.9 only. */
  MaterialDataSafetySheetNumber = 32,
  /** ITM-33 United Nations Standard Products and Services Code (UNSPSC) (CWE). In 2.8 to 2.9 only. */
  UnitedNationsStandardProductsAndServicesCodeUNSPSC = 33,
  /** ITM-34 Contract Date (DR). In 2.9 only. */
  ContractDate = 34,
  /** ITM-35 Manufacturer Contact Name (XPN). In 2.9 only. */
  ManufacturerContactName = 35,
  /** ITM-36 Manufacturer Contact Information (XTN). In 2.9 only. */
  ManufacturerContactInformation = 36,
  /** ITM-37 Class of Trade (ST). In 2.9 only. */
  ClassOfTrade = 37,
  /** ITM-38 Field Level Event Code (ID). In 2.9 only. */
  FieldLevelEventCode = 38,
}
