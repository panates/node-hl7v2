/**
 * Field positions of the RXD segment (Pharmacy/Treatment Dispense), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RXDSegment {
  /** RXD-1 Dispense Sub-ID Counter (NM). */
  DispenseSubIDCounter = 1,
  /** RXD-2 Dispense/Give Code (CWE). */
  DispenseGiveCode = 2,
  /** RXD-3 Date/Time Dispensed (DTM). */
  DateTimeDispensed = 3,
  /** RXD-4 Actual Dispense Amount (NM). */
  ActualDispenseAmount = 4,
  /** RXD-5 Actual Dispense Units (CWE). */
  ActualDispenseUnits = 5,
  /** RXD-6 Actual Dosage Form (CWE). */
  ActualDosageForm = 6,
  /** RXD-7 Prescription Number (ST). */
  PrescriptionNumber = 7,
  /** RXD-8 Number of Refills Remaining (NM). */
  NumberOfRefillsRemaining = 8,
  /** RXD-9 Dispense Notes (ST). */
  DispenseNotes = 9,
  /** RXD-10 Dispensing Provider (XCN). */
  DispensingProvider = 10,
  /** RXD-11 Substitution Status (ID). */
  SubstitutionStatus = 11,
  /** RXD-12 Total Daily Dose (CQ). */
  TotalDailyDose = 12,
  /** RXD-13 Dispense-to Location (LA2). In 2.2 to 2.7.1 only. */
  DispenseToLocation = 13,
  /** RXD-14 Needs Human Review (ID). */
  NeedsHumanReview = 14,
  /** RXD-15 Special Dispensing Instructions (CWE). */
  PharmacyTreatmentSupplierSSpecialDispensingInstructions = 15,
  /** RXD-16 Actual Strength (NM). In 2.3 to 2.9 only. */
  ActualStrength = 16,
  /** RXD-17 Actual Strength Unit (CWE). In 2.3 to 2.9 only. */
  ActualStrengthUnit = 17,
  /** RXD-18 Substance Lot Number (ST). In 2.3 to 2.9 only. */
  SubstanceLotNumber = 18,
  /** RXD-19 Substance Expiration Date (DTM). In 2.3 to 2.9 only. */
  SubstanceExpirationDate = 19,
  /** RXD-20 Substance Manufacturer Name (CWE). In 2.3 to 2.9 only. */
  SubstanceManufacturerName = 20,
  /** RXD-21 Indication (CWE). In 2.3 to 2.9 only. */
  Indication = 21,
  /** RXD-22 Dispense Package Size (NM). In 2.3 to 2.9 only. */
  DispensePackageSize = 22,
  /** RXD-23 Dispense Package Size Unit (CWE). In 2.3 to 2.9 only. */
  DispensePackageSizeUnit = 23,
  /** RXD-24 Dispense Package Method (ID). In 2.3 to 2.9 only. */
  DispensePackageMethod = 24,
  /** RXD-25 Supplementary Code (CWE). In 2.4 to 2.9 only. */
  SupplementaryCode = 25,
  /** RXD-26 Initiating Location (CWE). In 2.4 to 2.9 only. */
  InitiatingLocation = 26,
  /** RXD-27 Packaging/Assembly Location (CWE). In 2.4 to 2.9 only. */
  PackagingAssemblyLocation = 27,
  /** RXD-28 Actual Drug Strength Volume (NM). In 2.5 to 2.9 only. */
  ActualDrugStrengthVolume = 28,
  /** RXD-29 Actual Drug Strength Volume Units (CWE). In 2.5 to 2.9 only. */
  ActualDrugStrengthVolumeUnits = 29,
  /** RXD-30 Dispense to Pharmacy (CWE). In 2.5 to 2.9 only. */
  DispenseToPharmacy = 30,
  /** RXD-31 Dispense to Pharmacy Address (XAD). In 2.5 to 2.9 only. */
  DispenseToPharmacyAddress = 31,
  /** RXD-32 Pharmacy Order Type (ID). In 2.5 to 2.9 only. */
  PharmacyOrderType = 32,
  /** RXD-33 Dispense Type (CWE). In 2.5 to 2.9 only. */
  DispenseType = 33,
  /** RXD-34 Pharmacy Phone Number (XTN). In 2.7 to 2.9 only. */
  PharmacyPhoneNumber = 34,
  /** RXD-35 Dispense Tag Identifier (EI). In 2.8 to 2.9 only. */
  DispenseTagIdentifier = 35,
}
