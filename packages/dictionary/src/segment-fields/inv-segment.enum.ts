/**
 * Field positions of the INV segment (Inventory Detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum INVSegment {
  /** INV-1 Substance Identifier (CWE). */
  SubstanceIdentifier = 1,
  /** INV-2 Substance Status (CWE). */
  SubstanceStatus = 2,
  /** INV-3 Substance Type (CWE). */
  SubstanceType = 3,
  /** INV-4 Inventory Container Identifier (CWE). */
  InventoryContainerIdentifier = 4,
  /** INV-5 Container Carrier Identifier (CWE). */
  ContainerCarrierIdentifier = 5,
  /** INV-6 Position on Carrier (CWE). */
  PositionOnCarrier = 6,
  /** INV-7 Initial Quantity (NM). */
  InitialQuantity = 7,
  /** INV-8 Current Quantity (NM). */
  CurrentQuantity = 8,
  /** INV-9 Available Quantity (NM). */
  AvailableQuantity = 9,
  /** INV-10 Consumption Quantity (NM). */
  ConsumptionQuantity = 10,
  /** INV-11 Quantity Units (CWE). */
  QuantityUnits = 11,
  /** INV-12 Expiration Date/Time (DTM). */
  ExpirationDateTime = 12,
  /** INV-13 First Used Date/Time (DTM). */
  FirstUsedDateTime = 13,
  /** INV-14 On Board Stability Duration (TQ). In 2.4 to 2.6 only. */
  OnBoardStabilityDuration = 14,
  /** INV-15 Test/Fluid Identifier(s) (CWE). */
  TestFluidIdentifier = 15,
  /** INV-16 Manufacturer Lot Number (ST). */
  ManufacturerLotNumber = 16,
  /** INV-17 Manufacturer Identifier (CWE). */
  ManufacturerIdentifier = 17,
  /** INV-18 Supplier Identifier (CWE). */
  SupplierIdentifier = 18,
  /** INV-19 On Board Stability Time (CQ). In 2.5 to 2.9 only. */
  OnBoardStabilityTime = 19,
  /** INV-20 Target Value (CQ). In 2.5 to 2.9 only. */
  TargetValue = 20,
  /** INV-21 Equipment State Indicator Type Code (CWE). In 2.9 only. */
  EquipmentStateIndicatorTypeCode = 21,
  /** INV-22 Equipment State Indicator Value (CQ). In 2.9 only. */
  EquipmentStateIndicatorValue = 22,
}
