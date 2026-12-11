/**
 * Field positions of the RXG segment (Pharmacy/Treatment Give), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RXGSegment {
  /** RXG-1 Give Sub-ID Counter (NM). */
  GiveSubIDCounter = 1,
  /** RXG-2 Dispense Sub-ID Counter (NM). */
  DispenseSubIDCounter = 2,
  /** RXG-3 Quantity/Timing (TQ). In 2.2 to 2.6 only. */
  QuantityTiming = 3,
  /** RXG-4 Give Code (CWE). */
  GiveCode = 4,
  /** RXG-5 Give Amount - Minimum (NM). */
  GiveAmountMinimum = 5,
  /** RXG-6 Give Amount - Maximum (NM). */
  GiveAmountMaximum = 6,
  /** RXG-7 Give Units (CWE). */
  GiveUnits = 7,
  /** RXG-8 Give Dosage Form (CWE). */
  GiveDosageForm = 8,
  /** RXG-9 Administration Notes (CWE). */
  AdministrationNotes = 9,
  /** RXG-10 Substitution Status (ID). */
  SubstitutionStatus = 10,
  /** RXG-11 Dispense-to Location (LA2). In 2.2 to 2.7.1 only. */
  DispenseToLocation = 11,
  /** RXG-12 Needs Human Review (ID). */
  NeedsHumanReview = 12,
  /** RXG-13 Special Administration Instructions (CWE). */
  PharmacyTreatmentSupplierSSpecialAdministrationInstructions = 13,
  /** RXG-14 Give Per (Time Unit) (ST). */
  GivePer = 14,
  /** RXG-15 Give Rate Amount (ST). */
  GiveRateAmount = 15,
  /** RXG-16 Give Rate Units (CWE). */
  GiveRateUnits = 16,
  /** RXG-17 Give Strength (NM). In 2.3 to 2.9 only. */
  GiveStrength = 17,
  /** RXG-18 Give Strength Units (CWE). In 2.3 to 2.9 only. */
  GiveStrengthUnits = 18,
  /** RXG-19 Substance Lot Number (ST). In 2.3 to 2.9 only. */
  SubstanceLotNumber = 19,
  /** RXG-20 Substance Expiration Date (DTM). In 2.3 to 2.9 only. */
  SubstanceExpirationDate = 20,
  /** RXG-21 Substance Manufacturer Name (CWE). In 2.3 to 2.9 only. */
  SubstanceManufacturerName = 21,
  /** RXG-22 Indication (CWE). In 2.3 to 2.9 only. */
  Indication = 22,
  /** RXG-23 Give Drug Strength Volume (NM). In 2.5 to 2.9 only. */
  GiveDrugStrengthVolume = 23,
  /** RXG-24 Give Drug Strength Volume Units (CWE). In 2.5 to 2.9 only. */
  GiveDrugStrengthVolumeUnits = 24,
  /** RXG-25 Give Barcode Identifier (CWE). In 2.5 to 2.9 only. */
  GiveBarcodeIdentifier = 25,
  /** RXG-26 Pharmacy Order Type (ID). In 2.5 to 2.9 only. */
  PharmacyOrderType = 26,
  /** RXG-27 Dispense to Pharmacy (CWE). In 2.6 to 2.8.2 only. */
  DispenseToPharmacy = 27,
  /** RXG-28 Dispense to Pharmacy Address (XAD). In 2.6 to 2.8.2 only. */
  DispenseToPharmacyAddress = 28,
  /** RXG-29 Deliver-to Patient Location (PL). In 2.6 to 2.9 only. */
  DeliverToPatientLocation = 29,
  /** RXG-30 Deliver-to Address (XAD). In 2.6 to 2.9 only. */
  DeliverToAddress = 30,
  /** RXG-31 Give Tag Identifier (EI). In 2.8 to 2.9 only. */
  GiveTagIdentifier = 31,
  /** RXG-32 Dispense Amount (NM). In 2.8 to 2.9 only. */
  DispenseAmount = 32,
  /** RXG-33 Dispense Units (CWE). In 2.8 to 2.9 only. */
  DispenseUnits = 33,
}
