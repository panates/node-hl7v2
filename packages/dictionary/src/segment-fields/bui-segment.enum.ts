/**
 * Field positions of the BUI segment, every version together.
 * Defined in 2.8 to 2.9.
 */
export enum BUISegment {
  /** BUI-1 Set ID - BUI (SI). */
  SetID = 1,
  /** BUI-2 Blood Unit Identifier (EI). */
  BloodUnitIdentifier = 2,
  /** BUI-3 Blood Unit Type (CWE). */
  BloodUnitType = 3,
  /** BUI-4 Blood Unit Weight (NM). */
  BloodUnitWeight = 4,
  /** BUI-5 Weight Units (CNE). */
  WeightUnits = 5,
  /** BUI-6 Blood Unit Volume (NM). */
  BloodUnitVolume = 6,
  /** BUI-7 Volume Units (CNE). */
  VolumeUnits = 7,
  /** BUI-8 Container Catalog Number (ST). */
  ContainerCatalogNumber = 8,
  /** BUI-9 Container Lot Number (ST). */
  ContainerLotNumber = 9,
  /** BUI-10 Container Manufacturer (XON). */
  ContainerManufacturer = 10,
  /** BUI-11 Transport Temperature (NR). */
  TransportTemperature = 11,
  /** BUI-12 Transport Temperature Units (CNE). */
  TransportTemperatureUnits = 12,
  /** BUI-13 Action Code (ID). In 2.9 only. */
  ActionCode = 13,
}
