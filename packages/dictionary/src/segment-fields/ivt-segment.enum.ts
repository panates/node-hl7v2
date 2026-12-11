/**
 * Field positions of the IVT segment (Material Location), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum IVTSegment {
  /** IVT-1 Set Id - IVT (SI). */
  SetID = 1,
  /** IVT-2 Inventory Location Identifier (EI). */
  InventoryLocationIdentifier = 2,
  /** IVT-3 Inventory Location Name (ST). */
  InventoryLocationName = 3,
  /** IVT-4 Source Location Identifier (EI). */
  SourceLocationIdentifier = 4,
  /** IVT-5 Source Location Name (ST). */
  SourceLocationName = 5,
  /** IVT-6 Item Status (CWE). */
  ItemStatus = 6,
  /** IVT-7 Bin Location Identifier (EI). */
  BinLocationIdentifier = 7,
  /** IVT-8 Order Packaging (CWE). */
  OrderPackaging = 8,
  /** IVT-9 Issue Packaging (CWE). */
  IssuePackaging = 9,
  /** IVT-10 Default Inventory Asset Account (EI). */
  DefaultInventoryAssetAccount = 10,
  /** IVT-11 Patient Chargeable Indicator (CNE). */
  PatientChargeableIndicator = 11,
  /** IVT-12 Transaction Code (CWE). */
  TransactionCode = 12,
  /** IVT-13 Transaction Amount - Unit (CP). */
  TransactionAmountUnit = 13,
  /** IVT-14 Item Importance Code (CWE). */
  ItemImportanceCode = 14,
  /** IVT-15 Stocked Item Indicator (CNE). */
  StockedItemIndicator = 15,
  /** IVT-16 Consignment Item Indicator (CNE). */
  ConsignmentItemIndicator = 16,
  /** IVT-17 Reusable Item Indicator (CNE). */
  ReusableItemIndicator = 17,
  /** IVT-18 Reusable Cost (CP). */
  ReusableCost = 18,
  /** IVT-19 Substitute Item Identifier (EI). */
  SubstituteItemIdentifier = 19,
  /** IVT-20 Latex-Free Substitute Item Identifier (EI). */
  LatexFreeSubstituteItemIdentifier = 20,
  /** IVT-21 Recommended Reorder Theory (CWE). */
  RecommendedReorderTheory = 21,
  /** IVT-22 Recommended Safety Stock Days (NM). */
  RecommendedSafetyStockDays = 22,
  /** IVT-23 Recommended Maximum Days Inventory (NM). */
  RecommendedMaximumDaysInventory = 23,
  /** IVT-24 Recommended Order Point (NM). */
  RecommendedOrderPoint = 24,
  /** IVT-25 Recommended Order Amount (NM). */
  RecommendedOrderAmount = 25,
  /** IVT-26 Operating Room Par Level Indicator (CNE). */
  OperatingRoomParLevelIndicator = 26,
}
