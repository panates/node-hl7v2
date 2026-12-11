/**
 * Field positions of the DG1 segment (Diagnosis), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum DG1Segment {
  /** DG1-1 Set ID - DG1 (SI). */
  SetID = 1,
  /** DG1-2 Diagnosis Coding Method (ID). In 2.1 to 2.5.1 only. */
  DiagnosisCodingMethod = 2,
  /** DG1-3 Diagnosis Code - DG1 (CWE). */
  DiagnosisCodeDG1 = 3,
  /** DG1-4 Diagnosis Description (ST). In 2.1 to 2.5.1 only. */
  DiagnosisDescription = 4,
  /** DG1-5 Diagnosis Date/Time (DTM). */
  DiagnosisDateTime = 5,
  /** DG1-6 Diagnosis Type (CWE). */
  DiagnosisType = 6,
  /** DG1-7 Major Diagnostic Category (CE). In 2.1 to 2.5.1 only. */
  MajorDiagnosticCategory = 7,
  /** DG1-8 Diagnostic Related Group (CE). In 2.1 to 2.5.1 only. */
  DiagnosticRelatedGroup = 8,
  /** DG1-9 DRG Approval Indicator (ID). In 2.1 to 2.5.1 only. */
  DRGApprovalIndicator = 9,
  /** DG1-10 DRG Grouper Review Code (IS). In 2.1 to 2.5.1 only. */
  DRGGrouperReviewCode = 10,
  /** DG1-11 Outlier Type (CE). In 2.1 to 2.5.1 only. */
  OutlierType = 11,
  /** DG1-12 Outlier Days (NM). In 2.1 to 2.5.1 only. */
  OutlierDays = 12,
  /** DG1-13 Outlier Cost (CP). In 2.1 to 2.5.1 only. */
  OutlierCost = 13,
  /** DG1-14 Grouper Version And Type (ST). In 2.1 to 2.5.1 only. */
  GrouperVersionAndType = 14,
  /** DG1-15 Diagnosis Priority (NM). In 2.2 to 2.9 only. */
  DiagnosisPriority = 15,
  /** DG1-16 Diagnosing Clinician (XCN). In 2.2 to 2.9 only. */
  DiagnosingClinician = 16,
  /** DG1-17 Diagnosis Classification (CWE). In 2.3 to 2.9 only. */
  DiagnosisClassification = 17,
  /** DG1-18 Confidential Indicator (ID). In 2.3 to 2.9 only. */
  ConfidentialIndicator = 18,
  /** DG1-19 Attestation Date/Time (DTM). In 2.3 to 2.9 only. */
  AttestationDateTime = 19,
  /** DG1-20 Diagnosis Identifier (EI). In 2.5 to 2.9 only. */
  DiagnosisIdentifier = 20,
  /** DG1-21 Diagnosis Action Code (ID). In 2.5 to 2.9 only. */
  DiagnosisActionCode = 21,
  /** DG1-22 Parent Diagnosis (EI). In 2.6 to 2.9 only. */
  ParentDiagnosis = 22,
  /** DG1-23 DRG CCL Value Code (CWE). In 2.6 to 2.9 only. */
  DRGCCLValueCode = 23,
  /** DG1-24 DRG Grouping Usage (ID). In 2.6 to 2.9 only. */
  DRGGroupingUsage = 24,
  /** DG1-25 DRG Diagnosis Determination Status (CWE). In 2.6 to 2.9 only. */
  DRGDiagnosisDeterminationStatus = 25,
  /** DG1-26 Present On Admission (POA) Indicator (CWE). In 2.6 to 2.9 only. */
  PresentOnAdmissionPOAIndicator = 26,
}
