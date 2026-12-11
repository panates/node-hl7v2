/**
 * Field positions of the RX1 segment (Pharmacy order), every version together.
 * Defined in 2.1.
 */
export enum RX1Segment {
  /** RX1-1 UNUSED (ST). */
  UNUSED = 1,
  /** RX1-2 UNUSED (ST). */
  UNUSED2 = 2,
  /** RX1-3 ROUTE (ST). */
  Route = 3,
  /** RX1-4 SITE ADMINISTERED (ST). */
  SiteAdministered = 4,
  /** RX1-5 IV SOLUTION RATE (CQ). */
  IvSolutionRate = 5,
  /** RX1-6 DRUG STRENGTH (CQ). */
  DrugStrength = 6,
  /** RX1-7 FINAL CONCENTRATION (NM). */
  FinalConcentration = 7,
  /** RX1-8 FINAL VOLUME IN ML. (NM). */
  FinalVolumeInMl = 8,
  /** RX1-9 DRUG DOSE (CM). */
  DrugDose = 9,
  /** RX1-10 DRUG ROLE (ID). */
  DrugRole = 10,
  /** RX1-11 PRESCRIPTION SEQUENCE # (NM). */
  PrescriptionSequence = 11,
  /** RX1-12 QUANTITY DISPENSED (CQ). */
  QuantityDispensed = 12,
  /** RX1-13 UNUSED (ST). */
  UNUSED13 = 13,
  /** RX1-14 DRUG ID (CE). */
  DrugId = 14,
  /** RX1-15 COMPONENT DRUG IDS (ID). */
  ComponentDrugIds = 15,
  /** RX1-16 PRESCRIPTION TYPE (ID). */
  PrescriptionType = 16,
  /** RX1-17 SUBSTITUTION STATUS (ID). */
  SubstitutionStatus = 17,
  /** RX1-18 RX ORDER STATUS (ID). */
  RxOrderStatus = 18,
  /** RX1-19 NUMBER OF REFILLS (NM). */
  NumberOfRefills = 19,
  /** RX1-20 UNUSED (ST). */
  UNUSED20 = 20,
  /** RX1-21 REFILLS REMAINING (NM). */
  RefillsRemaining = 21,
  /** RX1-22 DEA CLASS (ID). */
  DeaClass = 22,
  /** RX1-23 ORDERING MD&apos;S DEA NUMBER (NM). */
  OrderingMdSDeaNumber = 23,
  /** RX1-24 UNUSED (ST). */
  UNUSED24 = 24,
  /** RX1-25 LAST REFILL DATE/TIME (TS). */
  LastRefillDateTime = 25,
  /** RX1-26 RX NUMBER (ST). */
  RxNumber = 26,
  /** RX1-27 PRN STATUS (ID). */
  PrnStatus = 27,
  /** RX1-28 PHARMACY INSTRUCTIONS (TX). */
  PharmacyInstructions = 28,
  /** RX1-29 PATIENT INSTRUCTIONS (TX). */
  PatientInstructions = 29,
  /** RX1-30 INSTRUCTIONS (SIG) (TX). */
  Instructions = 30,
}
