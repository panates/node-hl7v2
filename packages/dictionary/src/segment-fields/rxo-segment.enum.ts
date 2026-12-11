/**
 * Field positions of the RXO segment (Pharmacy/Treatment Order), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RXOSegment {
  /** RXO-1 Requested Give Code (CWE). */
  RequestedGiveCode = 1,
  /** RXO-2 Requested Give Amount - Minimum (NM). */
  RequestedGiveAmountMinimum = 2,
  /** RXO-3 Requested Give Amount - Maximum (NM). */
  RequestedGiveAmountMaximum = 3,
  /** RXO-4 Requested Give Units (CWE). */
  RequestedGiveUnits = 4,
  /** RXO-5 Requested Dosage Form (CWE). */
  RequestedDosageForm = 5,
  /** RXO-6 Provider's Pharmacy/Treatment Instructions (CWE). */
  ProviderSPharmacyTreatmentInstructions = 6,
  /** RXO-7 Provider's Administration Instructions (CWE). */
  ProviderSAdministrationInstructions = 7,
  /** RXO-8 Deliver-To Location (LA1). In 2.2 to 2.7.1 only. */
  DeliverToLocation = 8,
  /** RXO-9 Allow Substitutions (ID). */
  AllowSubstitutions = 9,
  /** RXO-10 Requested Dispense Code (CWE). */
  RequestedDispenseCode = 10,
  /** RXO-11 Requested Dispense Amount (NM). */
  RequestedDispenseAmount = 11,
  /** RXO-12 Requested Dispense Units (CWE). */
  RequestedDispenseUnits = 12,
  /** RXO-13 Number Of Refills (NM). */
  NumberOfRefills = 13,
  /** RXO-14 Ordering Provider's DEA Number (XCN). In 2.2 to 2.8.2 only. */
  OrderingProviderSDEANumber = 14,
  /** RXO-15 Pharmacist/Treatment Supplier's Verifier ID (XCN). */
  PharmacistTreatmentSupplierSVerifierID = 15,
  /** RXO-16 Needs Human Review (ID). */
  NeedsHumanReview = 16,
  /** RXO-17 Requested Give Per (Time Unit) (ST). */
  RequestedGivePer = 17,
  /** RXO-18 Requested Give Strength (NM). In 2.3 to 2.9 only. */
  RequestedGiveStrength = 18,
  /** RXO-19 Requested Give Strength Units (CWE). In 2.3 to 2.9 only. */
  RequestedGiveStrengthUnits = 19,
  /** RXO-20 Indication (CWE). In 2.3 to 2.9 only. */
  Indication = 20,
  /** RXO-21 Requested Give Rate Amount (ST). In 2.3 to 2.9 only. */
  RequestedGiveRateAmount = 21,
  /** RXO-22 Requested Give Rate Units (CWE). In 2.3 to 2.9 only. */
  RequestedGiveRateUnits = 22,
  /** RXO-23 Total Daily Dose (CQ). In 2.3.1 to 2.9 only. */
  TotalDailyDose = 23,
  /** RXO-24 Supplementary Code (CWE). In 2.4 to 2.9 only. */
  SupplementaryCode = 24,
  /** RXO-25 Requested Drug Strength Volume (NM). In 2.5 to 2.9 only. */
  RequestedDrugStrengthVolume = 25,
  /** RXO-26 Requested Drug Strength Volume Units (CWE). In 2.5 to 2.9 only. */
  RequestedDrugStrengthVolumeUnits = 26,
  /** RXO-27 Pharmacy Order Type (ID). In 2.5 to 2.9 only. */
  PharmacyOrderType = 27,
  /** RXO-28 Dispensing Interval (NM). In 2.5 to 2.9 only. */
  DispensingInterval = 28,
  /** RXO-29 Medication Instance Identifier (EI). In 2.6 to 2.9 only. */
  MedicationInstanceIdentifier = 29,
  /** RXO-30 Segment Instance Identifier (EI). In 2.6 to 2.9 only. */
  SegmentInstanceIdentifier = 30,
  /** RXO-31 Mood Code (CNE). In 2.6 to 2.9 only. */
  MoodCode = 31,
  /** RXO-32 Dispensing Pharmacy (CWE). In 2.6 to 2.9 only. */
  DispensingPharmacy = 32,
  /** RXO-33 Dispensing Pharmacy Address (XAD). In 2.6 to 2.9 only. */
  DispensingPharmacyAddress = 33,
  /** RXO-34 Deliver-to Patient Location (PL). In 2.6 to 2.9 only. */
  DeliverToPatientLocation = 34,
  /** RXO-35 Deliver-to Address (XAD). In 2.6 to 2.9 only. */
  DeliverToAddress = 35,
  /** RXO-36 Pharmacy Phone Number (XTN). In 2.7 to 2.9 only. */
  PharmacyPhoneNumber = 36,
}
