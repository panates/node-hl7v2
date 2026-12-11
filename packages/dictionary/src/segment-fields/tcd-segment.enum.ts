/**
 * Field positions of the TCD segment (Test Code Detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum TCDSegment {
  /** TCD-1 Universal Service Identifier (CWE). */
  UniversalServiceIdentifier = 1,
  /** TCD-2 Auto-Dilution Factor (SN). */
  AutoDilutionFactor = 2,
  /** TCD-3 Rerun Dilution Factor (SN). */
  RerunDilutionFactor = 3,
  /** TCD-4 Pre-Dilution Factor (SN). */
  PreDilutionFactor = 4,
  /** TCD-5 Endogenous Content of Pre-Dilution Diluent (SN). */
  EndogenousContentOfPreDilutionDiluent = 5,
  /** TCD-6 Automatic Repeat Allowed (ID). */
  AutomaticRepeatAllowed = 6,
  /** TCD-7 Reflex Allowed (ID). */
  ReflexAllowed = 7,
  /** TCD-8 Analyte Repeat Status (CWE). */
  AnalyteRepeatStatus = 8,
  /** TCD-9 Specimen Consumption Quantity (CQ). In 2.9 only. */
  SpecimenConsumptionQuantity = 9,
  /** TCD-10 Pool Size (NM). In 2.9 only. */
  PoolSize = 10,
  /** TCD-11 Auto-Dilution Type (CWE). In 2.9 only. */
  AutoDilutionType = 11,
}
