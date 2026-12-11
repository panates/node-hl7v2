/**
 * Field positions of the TCC segment (Test Code Configuration), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum TCCSegment {
  /** TCC-1 Universal Service Identifier (CWE). */
  UniversalServiceIdentifier = 1,
  /** TCC-2 Equipment Test Application Identifier (EI). */
  EquipmentTestApplicationIdentifier = 2,
  /** TCC-3 Specimen Source (SPS). In 2.4 to 2.6 only. */
  SpecimenSource = 3,
  /** TCC-4 Auto-Dilution Factor Default (SN). */
  AutoDilutionFactorDefault = 4,
  /** TCC-5 Rerun Dilution Factor Default (SN). */
  RerunDilutionFactorDefault = 5,
  /** TCC-6 Pre-Dilution Factor Default (SN). */
  PreDilutionFactorDefault = 6,
  /** TCC-7 Endogenous Content of Pre-Dilution Diluent (SN). */
  EndogenousContentOfPreDilutionDiluent = 7,
  /** TCC-8 Inventory Limits Warning Level (NM). */
  InventoryLimitsWarningLevel = 8,
  /** TCC-9 Automatic Rerun Allowed (ID). */
  AutomaticRerunAllowed = 9,
  /** TCC-10 Automatic Repeat Allowed (ID). */
  AutomaticRepeatAllowed = 10,
  /** TCC-11 Automatic Reflex Allowed (ID). */
  AutomaticReflexAllowed = 11,
  /** TCC-12 Equipment Dynamic Range (SN). */
  EquipmentDynamicRange = 12,
  /** TCC-13 Units (CWE). */
  Units = 13,
  /** TCC-14 Processing Type (CWE). */
  ProcessingType = 14,
  /** TCC-15 Test Criticality (CWE). In 2.8 to 2.9 only. */
  TestCriticality = 15,
}
