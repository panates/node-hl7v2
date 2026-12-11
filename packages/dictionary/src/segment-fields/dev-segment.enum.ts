/**
 * Field positions of the DEV segment, every version together.
 * Defined in 2.9.
 */
export enum DEVSegment {
  /** DEV-1 Action Code (ID). */
  ActionCode = 1,
  /** DEV-2 Unique Device Identifier (EI). */
  UniqueDeviceIdentifier = 2,
  /** DEV-3 Device Type (CNE). */
  DeviceType = 3,
  /** DEV-4 Device Status (CNE). */
  DeviceStatus = 4,
  /** DEV-5 Manufacturer/Distributor (XON). */
  ManufacturerDistributor = 5,
  /** DEV-6 Brand Name (ST). */
  BrandName = 6,
  /** DEV-7 Model Identifier (ST). */
  ModelIdentifier = 7,
  /** DEV-8 Catalogue Identifier (ST). */
  CatalogueIdentifier = 8,
  /** DEV-9 UDI Device Identifier (EI). */
  UDIDeviceIdentifier = 9,
  /** DEV-10 Device Lot Number (ST). */
  DeviceLotNumber = 10,
  /** DEV-11 Device Serial Number (ST). */
  DeviceSerialNumber = 11,
  /** DEV-12 Device Manufacture Date (DTM). */
  DeviceManufactureDate = 12,
  /** DEV-13 Device Expiry Date (DTM). */
  DeviceExpiryDate = 13,
  /** DEV-14 Safety Characteristics (CWE). */
  SafetyCharacteristics = 14,
  /** DEV-15 Device Donation Identification (EI). */
  DeviceDonationIdentification = 15,
  /** DEV-16 Software Version Number (ST). */
  SoftwareVersionNumber = 16,
  /** DEV-17 Implantation Status (CNE). */
  ImplantationStatus = 17,
}
