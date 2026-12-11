/**
 * Field positions of the RXE segment (Pharmacy/Treatment Encoded Order), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RXESegment {
  /** RXE-1 Quantity/Timing (TQ). In 2.2 to 2.6 only. */
  QuantityTiming = 1,
  /** RXE-2 Give Code (CWE). */
  GiveCode = 2,
  /** RXE-3 Give Amount - Minimum (NM). */
  GiveAmountMinimum = 3,
  /** RXE-4 Give Amount - Maximum (NM). */
  GiveAmountMaximum = 4,
  /** RXE-5 Give Units (CWE). */
  GiveUnits = 5,
  /** RXE-6 Give Dosage Form (CWE). */
  GiveDosageForm = 6,
  /** RXE-7 Provider's Administration Instructions (CWE). */
  ProviderSAdministrationInstructions = 7,
  /** RXE-8 Deliver-To Location (LA1). In 2.2 to 2.6 only. */
  DeliverToLocation = 8,
  /** RXE-9 Substitution Status (ID). */
  SubstitutionStatus = 9,
  /** RXE-10 Dispense Amount (NM). */
  DispenseAmount = 10,
  /** RXE-11 Dispense Units (CWE). */
  DispenseUnits = 11,
  /** RXE-12 Number Of Refills (NM). */
  NumberOfRefills = 12,
  /** RXE-13 Ordering Provider's DEA Number (XCN). */
  OrderingProviderSDEANumber = 13,
  /** RXE-14 Pharmacist/Treatment Supplier's Verifier ID (XCN). */
  PharmacistTreatmentSupplierSVerifierID = 14,
  /** RXE-15 Prescription Number (ST). */
  PrescriptionNumber = 15,
  /** RXE-16 Number of Refills Remaining (NM). */
  NumberOfRefillsRemaining = 16,
  /** RXE-17 Number of Refills/Doses Dispensed (NM). */
  NumberOfRefillsDosesDispensed = 17,
  /** RXE-18 D/T of Most Recent Refill or Dose Dispensed (DTM). */
  DTOfMostRecentRefillOrDoseDispensed = 18,
  /** RXE-19 Total Daily Dose (CQ). */
  TotalDailyDose = 19,
  /** RXE-20 Needs Human Review (ID). */
  NeedsHumanReview = 20,
  /** RXE-21 Special Dispensing Instructions (CWE). */
  PharmacyTreatmentSupplierSSpecialDispensingInstructions = 21,
  /** RXE-22 Give Per (Time Unit) (ST). */
  GivePer = 22,
  /** RXE-23 Give Rate Amount (ST). */
  GiveRateAmount = 23,
  /** RXE-24 Give Rate Units (CWE). */
  GiveRateUnits = 24,
  /** RXE-25 Give Strength (NM). In 2.3 to 2.9 only. */
  GiveStrength = 25,
  /** RXE-26 Give Strength Units (CWE). In 2.3 to 2.9 only. */
  GiveStrengthUnits = 26,
  /** RXE-27 Give Indication (CWE). In 2.3 to 2.9 only. */
  GiveIndication = 27,
  /** RXE-28 Dispense Package Size (NM). In 2.3 to 2.9 only. */
  DispensePackageSize = 28,
  /** RXE-29 Dispense Package Size Unit (CWE). In 2.3 to 2.9 only. */
  DispensePackageSizeUnit = 29,
  /** RXE-30 Dispense Package Method (ID). In 2.3 to 2.9 only. */
  DispensePackageMethod = 30,
  /** RXE-31 Supplementary Code (CWE). In 2.4 to 2.9 only. */
  SupplementaryCode = 31,
  /** RXE-32 Original Order Date/Time (DTM). In 2.5 to 2.9 only. */
  OriginalOrderDateTime = 32,
  /** RXE-33 Give Drug Strength Volume (NM). In 2.5 to 2.9 only. */
  GiveDrugStrengthVolume = 33,
  /** RXE-34 Give Drug Strength Volume Units (CWE). In 2.5 to 2.9 only. */
  GiveDrugStrengthVolumeUnits = 34,
  /** RXE-35 Controlled Substance Schedule (CWE). In 2.5 to 2.9 only. */
  ControlledSubstanceSchedule = 35,
  /** RXE-36 Formulary Status (ID). In 2.5 to 2.9 only. */
  FormularyStatus = 36,
  /** RXE-37 Pharmaceutical Substance Alternative (CWE). In 2.5 to 2.9 only. */
  PharmaceuticalSubstanceAlternative = 37,
  /** RXE-38 Pharmacy of Most Recent Fill (CWE). In 2.5 to 2.9 only. */
  PharmacyOfMostRecentFill = 38,
  /** RXE-39 Initial Dispense Amount (NM). In 2.5 to 2.9 only. */
  InitialDispenseAmount = 39,
  /** RXE-40 Dispensing Pharmacy (CWE). In 2.5 to 2.9 only. */
  DispensingPharmacy = 40,
  /** RXE-41 Dispensing Pharmacy Address (XAD). In 2.5 to 2.9 only. */
  DispensingPharmacyAddress = 41,
  /** RXE-42 Deliver-to Patient Location (PL). In 2.5 to 2.9 only. */
  DeliverToPatientLocation = 42,
  /** RXE-43 Deliver-to Address (XAD). In 2.5 to 2.9 only. */
  DeliverToAddress = 43,
  /** RXE-44 Pharmacy Order Type (ID). In 2.5 to 2.9 only. */
  PharmacyOrderType = 44,
  /** RXE-45 Pharmacy Phone Number (XTN). In 2.7 to 2.9 only. */
  PharmacyPhoneNumber = 45,
}
