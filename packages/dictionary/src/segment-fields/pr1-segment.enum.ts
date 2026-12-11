/**
 * Field positions of the PR1 segment (Procedures), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum PR1Segment {
  /** PR1-1 Set ID - PR1 (SI). */
  SetID = 1,
  /** PR1-2 Procedure Coding Method (IS). In 2.1 to 2.5.1 only. */
  ProcedureCodingMethod = 2,
  /** PR1-3 Procedure Code (CNE). */
  ProcedureCode = 3,
  /** PR1-4 Procedure Description (ST). In 2.1 to 2.5.1 only. */
  ProcedureDescription = 4,
  /** PR1-5 Procedure Date/Time (DTM). */
  ProcedureDateTime = 5,
  /** PR1-6 Procedure Functional Type (CWE). */
  ProcedureFunctionalType = 6,
  /** PR1-7 Procedure Minutes (NM). */
  ProcedureMinutes = 7,
  /** PR1-8 Anesthesiologist (XCN). In 2.1 to 2.5.1 only. */
  Anesthesiologist = 8,
  /** PR1-9 Anesthesia Code (CWE). */
  AnesthesiaCode = 9,
  /** PR1-10 Anesthesia Minutes (NM). */
  AnesthesiaMinutes = 10,
  /** PR1-11 Surgeon (XCN). In 2.1 to 2.5.1 only. */
  Surgeon = 11,
  /** PR1-12 Procedure Practitioner (XCN). In 2.1 to 2.5.1 only. */
  ProcedurePractitioner = 12,
  /** PR1-13 Consent Code (CWE). */
  ConsentCode = 13,
  /** PR1-14 Procedure Priority (NM). In 2.2 to 2.9 only. */
  ProcedurePriority = 14,
  /** PR1-15 Associated Diagnosis Code (CWE). In 2.3 to 2.9 only. */
  AssociatedDiagnosisCode = 15,
  /** PR1-16 Procedure Code Modifier (CNE). In 2.3.1 to 2.9 only. */
  ProcedureCodeModifier = 16,
  /** PR1-17 Procedure DRG Type (CWE). In 2.4 to 2.9 only. */
  ProcedureDRGType = 17,
  /** PR1-18 Tissue Type Code (CWE). In 2.4 to 2.9 only. */
  TissueTypeCode = 18,
  /** PR1-19 Procedure Identifier (EI). In 2.5 to 2.9 only. */
  ProcedureIdentifier = 19,
  /** PR1-20 Procedure Action Code (ID). In 2.5 to 2.9 only. */
  ProcedureActionCode = 20,
  /** PR1-21 DRG Procedure Determination Status (CWE). In 2.6 to 2.9 only. */
  DRGProcedureDeterminationStatus = 21,
  /** PR1-22 DRG Procedure Relevance (CWE). In 2.6 to 2.9 only. */
  DRGProcedureRelevance = 22,
  /** PR1-23 Treating Organizational Unit (PL). In 2.7 to 2.9 only. */
  TreatingOrganizationalUnit = 23,
  /** PR1-24 Respiratory Within Surgery (ID). In 2.7 to 2.9 only. */
  RespiratoryWithinSurgery = 24,
  /** PR1-25 Parent Procedure ID (EI). In 2.7 to 2.9 only. */
  ParentProcedureID = 25,
}
