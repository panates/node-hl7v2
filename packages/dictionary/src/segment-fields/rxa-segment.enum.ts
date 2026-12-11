/**
 * Field positions of the RXA segment (Pharmacy/Treatment Administration), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RXASegment {
  /** RXA-1 Give Sub-ID Counter (NM). */
  GiveSubIDCounter = 1,
  /** RXA-2 Administration Sub-ID Counter (NM). */
  AdministrationSubIDCounter = 2,
  /** RXA-3 Date/Time Start of Administration (DTM). */
  DateTimeStartOfAdministration = 3,
  /** RXA-4 Date/Time End of Administration (DTM). */
  DateTimeEndOfAdministration = 4,
  /** RXA-5 Administered Code (CWE). */
  AdministeredCode = 5,
  /** RXA-6 Administered Amount (NM). */
  AdministeredAmount = 6,
  /** RXA-7 Administered Units (CWE). */
  AdministeredUnits = 7,
  /** RXA-8 Administered Dosage Form (CWE). */
  AdministeredDosageForm = 8,
  /** RXA-9 Administration Notes (CWE). */
  AdministrationNotes = 9,
  /** RXA-10 Administering Provider (XCN). */
  AdministeringProvider = 10,
  /** RXA-11 Administered-at Location (LA2). In 2.2 to 2.7.1 only. */
  AdministeredAtLocation = 11,
  /** RXA-12 Administered Per (Time Unit) (ST). */
  AdministeredPer = 12,
  /** RXA-13 Administered Strength (NM). In 2.3 to 2.9 only. */
  AdministeredStrength = 13,
  /** RXA-14 Administered Strength Units (CWE). In 2.3 to 2.9 only. */
  AdministeredStrengthUnits = 14,
  /** RXA-15 Substance Lot Number (ST). In 2.3 to 2.9 only. */
  SubstanceLotNumber = 15,
  /** RXA-16 Substance Expiration Date (DTM). In 2.3 to 2.9 only. */
  SubstanceExpirationDate = 16,
  /** RXA-17 Substance Manufacturer Name (CWE). In 2.3 to 2.9 only. */
  SubstanceManufacturerName = 17,
  /** RXA-18 Substance/Treatment Refusal Reason (CWE). In 2.3 to 2.9 only. */
  SubstanceTreatmentRefusalReason = 18,
  /** RXA-19 Indication (CWE). In 2.3 to 2.9 only. */
  Indication = 19,
  /** RXA-20 Completion Status (ID). In 2.3 to 2.9 only. */
  CompletionStatus = 20,
  /** RXA-21 Action Code - RXA (ID). In 2.3 to 2.9 only. */
  ActionCodeRXA = 21,
  /** RXA-22 System Entry Date/Time (DTM). In 2.3 to 2.9 only. */
  SystemEntryDateTime = 22,
  /** RXA-23 Administered Drug Strength Volume (NM). In 2.5 to 2.9 only. */
  AdministeredDrugStrengthVolume = 23,
  /** RXA-24 Administered Drug Strength Volume Units (CWE). In 2.5 to 2.9 only. */
  AdministeredDrugStrengthVolumeUnits = 24,
  /** RXA-25 Administered Barcode Identifier (CWE). In 2.5 to 2.9 only. */
  AdministeredBarcodeIdentifier = 25,
  /** RXA-26 Pharmacy Order Type (ID). In 2.5 to 2.9 only. */
  PharmacyOrderType = 26,
  /** RXA-27 Administer-at (PL). In 2.6 to 2.9 only. */
  AdministerAt = 27,
  /** RXA-28 Administered-at Address (XAD). In 2.6 to 2.9 only. */
  AdministeredAtAddress = 28,
  /** RXA-29 Administered Tag Identifier (EI). In 2.8 to 2.9 only. */
  AdministeredTagIdentifier = 29,
}
