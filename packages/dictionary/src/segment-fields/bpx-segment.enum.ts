/**
 * Field positions of the BPX segment (Blood product dispense status), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum BPXSegment {
  /** BPX-1 Set ID - BPX (SI). */
  SetID = 1,
  /** BPX-2 BP Dispense Status (CWE). */
  BPDispenseStatus = 2,
  /** BPX-3 BP Status (ID). */
  BPStatus = 3,
  /** BPX-4 BP Date/Time of Status (DTM). */
  BPDateTimeOfStatus = 4,
  /** BPX-5 BC Donation ID (EI). */
  BCDonationID = 5,
  /** BPX-6 BC Component (CNE). */
  BCComponent = 6,
  /** BPX-7 BC Donation Type / Intended Use (CNE). */
  BCDonationTypeIntendedUse = 7,
  /** BPX-8 CP Commercial Product (CWE). */
  CPCommercialProduct = 8,
  /** BPX-9 CP Manufacturer (XON). */
  CPManufacturer = 9,
  /** BPX-10 CP Lot Number (EI). */
  CPLotNumber = 10,
  /** BPX-11 BP Blood Group (CNE). */
  BPBloodGroup = 11,
  /** BPX-12 BC Special Testing (CNE). */
  BCSpecialTesting = 12,
  /** BPX-13 BP Expiration Date/Time (DTM). */
  BPExpirationDateTime = 13,
  /** BPX-14 BP Quantity (NM). */
  BPQuantity = 14,
  /** BPX-15 BP Amount (NM). */
  BPAmount = 15,
  /** BPX-16 BP Units (CWE). */
  BPUnits = 16,
  /** BPX-17 BP Unique ID (EI). */
  BPUniqueID = 17,
  /** BPX-18 BP Actual Dispensed To Location (PL). */
  BPActualDispensedToLocation = 18,
  /** BPX-19 BP Actual Dispensed To Address (XAD). */
  BPActualDispensedToAddress = 19,
  /** BPX-20 BP Dispensed to Receiver (XCN). */
  BPDispensedToReceiver = 20,
  /** BPX-21 BP Dispensing Individual (XCN). */
  BPDispensingIndividual = 21,
  /** BPX-22 Action Code (ID). In 2.9 only. */
  ActionCode = 22,
}
