/**
 * Field positions of the ABS segment (Abstract), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum ABSSegment {
  /** ABS-1 Discharge Care Provider (XCN). */
  DischargeCareProvider = 1,
  /** ABS-2 Transfer Medical Service Code (CWE). */
  TransferMedicalServiceCode = 2,
  /** ABS-3 Severity of Illness Code (CWE). */
  SeverityOfIllnessCode = 3,
  /** ABS-4 Date/Time of Attestation (DTM). */
  DateTimeOfAttestation = 4,
  /** ABS-5 Attested By (XCN). */
  AttestedBy = 5,
  /** ABS-6 Triage Code (CWE). */
  TriageCode = 6,
  /** ABS-7 Abstract Completion Date/Time (DTM). */
  AbstractCompletionDateTime = 7,
  /** ABS-8 Abstracted By (XCN). */
  AbstractedBy = 8,
  /** ABS-9 Case Category Code (CWE). */
  CaseCategoryCode = 9,
  /** ABS-10 Caesarian Section Indicator (ID). */
  CaesarianSectionIndicator = 10,
  /** ABS-11 Gestation Category Code (CWE). */
  GestationCategoryCode = 11,
  /** ABS-12 Gestation Period - Weeks (NM). */
  GestationPeriodWeeks = 12,
  /** ABS-13 Newborn Code (CWE). */
  NewbornCode = 13,
  /** ABS-14 Stillborn Indicator (ID). */
  StillbornIndicator = 14,
}
