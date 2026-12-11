/**
 * Field positions of the SLT segment (Sterilization Lot), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum SLTSegment {
  /** SLT-1 Device Number (EI). */
  DeviceNumber = 1,
  /** SLT-2 Device Name (ST). */
  DeviceName = 2,
  /** SLT-3 Lot Number (EI). */
  LotNumber = 3,
  /** SLT-4 Item Identifier (EI). */
  ItemIdentifier = 4,
  /** SLT-5 Bar Code (ST). */
  BarCode = 5,
}
