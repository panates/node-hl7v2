/**
 * Field positions of the IIM segment (Inventory Item Master), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum IIMSegment {
  /** IIM-1 Primary Key Value - IIM (CWE). */
  PrimaryKeyValueIIM = 1,
  /** IIM-2 Service Item Code (CWE). */
  ServiceItemCode = 2,
  /** IIM-3 Inventory Lot Number (ST). */
  InventoryLotNumber = 3,
  /** IIM-4 Inventory Expiration Date (DTM). */
  InventoryExpirationDate = 4,
  /** IIM-5 Inventory Manufacturer Name (CWE). */
  InventoryManufacturerName = 5,
  /** IIM-6 Inventory Location (CWE). */
  InventoryLocation = 6,
  /** IIM-7 Inventory Received Date (DTM). */
  InventoryReceivedDate = 7,
  /** IIM-8 Inventory Received Quantity (NM). */
  InventoryReceivedQuantity = 8,
  /** IIM-9 Inventory Received Quantity Unit (CWE). */
  InventoryReceivedQuantityUnit = 9,
  /** IIM-10 Inventory Received Item Cost (MO). */
  InventoryReceivedItemCost = 10,
  /** IIM-11 Inventory On Hand Date (DTM). */
  InventoryOnHandDate = 11,
  /** IIM-12 Inventory On Hand Quantity (NM). */
  InventoryOnHandQuantity = 12,
  /** IIM-13 Inventory On Hand Quantity Unit (CWE). */
  InventoryOnHandQuantityUnit = 13,
  /** IIM-14 Procedure Code (CNE). */
  ProcedureCode = 14,
  /** IIM-15 Procedure Code Modifier (CNE). */
  ProcedureCodeModifier = 15,
}
