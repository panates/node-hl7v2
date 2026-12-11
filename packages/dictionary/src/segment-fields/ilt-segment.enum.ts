/**
 * Field positions of the ILT segment (Material Lot), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum ILTSegment {
  /** ILT-1 Set Id - ILT (SI). */
  SetID = 1,
  /** ILT-2 Inventory Lot Number (ST). */
  InventoryLotNumber = 2,
  /** ILT-3 Inventory Expiration Date (DTM). */
  InventoryExpirationDate = 3,
  /** ILT-4 Inventory Received Date (DTM). */
  InventoryReceivedDate = 4,
  /** ILT-5 Inventory Received Quantity (NM). */
  InventoryReceivedQuantity = 5,
  /** ILT-6 Inventory Received Quantity Unit (CWE). */
  InventoryReceivedQuantityUnit = 6,
  /** ILT-7 Inventory Received Item Cost (MO). */
  InventoryReceivedItemCost = 7,
  /** ILT-8 Inventory On Hand Date (DTM). */
  InventoryOnHandDate = 8,
  /** ILT-9 Inventory On Hand Quantity (NM). */
  InventoryOnHandQuantity = 9,
  /** ILT-10 Inventory On Hand Quantity Unit (CWE). */
  InventoryOnHandQuantityUnit = 10,
}
