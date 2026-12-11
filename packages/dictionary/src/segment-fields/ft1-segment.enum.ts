/**
 * Field positions of the FT1 segment (Financial Transaction), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum FT1Segment {
  /** FT1-1 Set ID - FT1 (SI). */
  SetID = 1,
  /** FT1-2 Transaction ID (CX). */
  TransactionID = 2,
  /** FT1-3 Transaction Batch ID (ST). */
  TransactionBatchID = 3,
  /** FT1-4 Transaction Date (DR). */
  TransactionDate = 4,
  /** FT1-5 Transaction Posting Date (DTM). */
  TransactionPostingDate = 5,
  /** FT1-6 Transaction Type (CWE). */
  TransactionType = 6,
  /** FT1-7 Transaction Code (CWE). */
  TransactionCode = 7,
  /** FT1-8 Transaction Description (ST). In 2.1 to 2.5.1 only. */
  TransactionDescription = 8,
  /** FT1-9 Transaction Description - Alt (ST). In 2.1 to 2.5.1 only. */
  TransactionDescriptionAlt = 9,
  /** FT1-10 Transaction Quantity (NM). */
  TransactionQuantity = 10,
  /** FT1-11 Transaction Amount - Extended (CP). */
  TransactionAmountExtended = 11,
  /** FT1-12 Transaction Amount - Unit (CP). */
  TransactionAmountUnit = 12,
  /** FT1-13 Department Code (CWE). */
  DepartmentCode = 13,
  /** FT1-14 Health Plan ID (CWE). */
  HealthPlanID = 14,
  /** FT1-15 Insurance Amount (CP). */
  InsuranceAmount = 15,
  /** FT1-16 Assigned Patient Location (PL). */
  AssignedPatientLocation = 16,
  /** FT1-17 Fee Schedule (CWE). */
  FeeSchedule = 17,
  /** FT1-18 Patient Type (CWE). */
  PatientType = 18,
  /** FT1-19 Diagnosis Code - FT1 (CWE). */
  DiagnosisCodeFT1 = 19,
  /** FT1-20 Performed By Code (XCN). */
  PerformedByCode = 20,
  /** FT1-21 Ordered By Code (XCN). */
  OrderedByCode = 21,
  /** FT1-22 Unit Cost (CP). */
  UnitCost = 22,
  /** FT1-23 Filler Order Number (EI). In 2.2 to 2.9 only. */
  FillerOrderNumber = 23,
  /** FT1-24 Entered By Code (XCN). In 2.3 to 2.9 only. */
  EnteredByCode = 24,
  /** FT1-25 Procedure Code (CNE). In 2.3 to 2.9 only. */
  ProcedureCode = 25,
  /** FT1-26 Procedure Code Modifier (CNE). In 2.3.1 to 2.9 only. */
  ProcedureCodeModifier = 26,
  /** FT1-27 Advanced Beneficiary Notice Code (CWE). In 2.5 to 2.9 only. */
  AdvancedBeneficiaryNoticeCode = 27,
  /** FT1-28 Medically Necessary Duplicate Procedure Reason (CWE). In 2.5 to 2.9 only. */
  MedicallyNecessaryDuplicateProcedureReason = 28,
  /** FT1-29 NDC Code (CWE). In 2.5 to 2.9 only. */
  NDCCode = 29,
  /** FT1-30 Payment Reference ID (CX). In 2.5 to 2.9 only. */
  PaymentReferenceID = 30,
  /** FT1-31 Transaction Reference Key (SI). In 2.5 to 2.9 only. */
  TransactionReferenceKey = 31,
  /** FT1-32 Performing Facility (XON). In 2.7 to 2.9 only. */
  PerformingFacility = 32,
  /** FT1-33 Ordering Facility (XON). In 2.7 to 2.9 only. */
  OrderingFacility = 33,
  /** FT1-34 Item Number (CWE). In 2.7 to 2.9 only. */
  ItemNumber = 34,
  /** FT1-35 Model Number (ST). In 2.7 to 2.9 only. */
  ModelNumber = 35,
  /** FT1-36 Special Processing Code (CWE). In 2.7 to 2.9 only. */
  SpecialProcessingCode = 36,
  /** FT1-37 Clinic Code (CWE). In 2.7 to 2.9 only. */
  ClinicCode = 37,
  /** FT1-38 Referral Number (CX). In 2.7 to 2.9 only. */
  ReferralNumber = 38,
  /** FT1-39 Authorization Number (CX). In 2.7 to 2.9 only. */
  AuthorizationNumber = 39,
  /** FT1-40 Service Provider Taxonomy Code (CWE). In 2.7 to 2.9 only. */
  ServiceProviderTaxonomyCode = 40,
  /** FT1-41 Revenue Code (CWE). In 2.7 to 2.9 only. */
  RevenueCode = 41,
  /** FT1-42 Prescription Number (ST). In 2.7 to 2.9 only. */
  PrescriptionNumber = 42,
  /** FT1-43 NDC Qty and UOM (CQ). In 2.7 to 2.9 only. */
  NDCQtyAndUOM = 43,
  /** FT1-44 DME Certificate of Medical Necessity Transmission Code (CWE). In 2.9 only. */
  DMECertificateOfMedicalNecessityTransmissionCode = 44,
  /** FT1-45 DME Certification Type Code (CWE). In 2.9 only. */
  DMECertificationTypeCode = 45,
  /** FT1-46 DME Duration Value (NM). In 2.9 only. */
  DMEDurationValue = 46,
  /** FT1-47 DME Certification Revision Date (DT). In 2.9 only. */
  DMECertificationRevisionDate = 47,
  /** FT1-48 DME Initial Certification Date (DT). In 2.9 only. */
  DMEInitialCertificationDate = 48,
  /** FT1-49 DME Last Certification Date (DT). In 2.9 only. */
  DMELastCertificationDate = 49,
  /** FT1-50 DME Length of Medical Necessity Days (NM). In 2.9 only. */
  DMELengthOfMedicalNecessityDays = 50,
  /** FT1-51 DME Rental Price (MO). In 2.9 only. */
  DMERentalPrice = 51,
  /** FT1-52 DME Purchase Price (MO). In 2.9 only. */
  DMEPurchasePrice = 52,
  /** FT1-53 DME Frequency Code (CWE). In 2.9 only. */
  DMEFrequencyCode = 53,
  /** FT1-54 DME Certification Condition Indicator (ID). In 2.9 only. */
  DMECertificationConditionIndicator = 54,
  /** FT1-55 DME Condition Indicator Code (CWE). In 2.9 only. */
  DMEConditionIndicatorCode = 55,
  /** FT1-56 Service Reason Code (CWE). In 2.9 only. */
  ServiceReasonCode = 56,
}
