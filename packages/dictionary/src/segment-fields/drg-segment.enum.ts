/**
 * Field positions of the DRG segment (Diagnosis Related Group), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum DRGSegment {
  /** DRG-1 Diagnostic Related Group (CNE). */
  DiagnosticRelatedGroup = 1,
  /** DRG-2 DRG Assigned Date/Time (DTM). */
  DRGAssignedDateTime = 2,
  /** DRG-3 DRG Approval Indicator (ID). */
  DRGApprovalIndicator = 3,
  /** DRG-4 DRG Grouper Review Code (CWE). */
  DRGGrouperReviewCode = 4,
  /** DRG-5 Outlier Type (CWE). */
  OutlierType = 5,
  /** DRG-6 Outlier Days (NM). */
  OutlierDays = 6,
  /** DRG-7 Outlier Cost (CP). */
  OutlierCost = 7,
  /** DRG-8 DRG Payor (CWE). */
  DRGPayor = 8,
  /** DRG-9 Outlier Reimbursement (CP). */
  OutlierReimbursement = 9,
  /** DRG-10 Confidential Indicator (ID). */
  ConfidentialIndicator = 10,
  /** DRG-11 DRG Transfer Type (CWE). In 2.4 to 2.9 only. */
  DRGTransferType = 11,
  /** DRG-12 Name of Coder (XPN). In 2.6 to 2.9 only. */
  NameOfCoder = 12,
  /** DRG-13 Grouper Status (CWE). In 2.6 to 2.9 only. */
  GrouperStatus = 13,
  /** DRG-14 PCCL Value Code (CWE). In 2.6 to 2.9 only. */
  PCCLValueCode = 14,
  /** DRG-15 Effective Weight (NM). In 2.6 to 2.9 only. */
  EffectiveWeight = 15,
  /** DRG-16 Monetary Amount (MO). In 2.6 to 2.9 only. */
  MonetaryAmount = 16,
  /** DRG-17 Status Patient (CWE). In 2.6 to 2.9 only. */
  StatusPatient = 17,
  /** DRG-18 Grouper Software Name (ST). In 2.6 to 2.9 only. */
  GrouperSoftwareName = 18,
  /** DRG-19 Grouper Software Version (ST). In 2.6 to 2.9 only. */
  GrouperSoftwareVersion = 19,
  /** DRG-20 Status Financial Calculation (CWE). In 2.6 to 2.9 only. */
  StatusFinancialCalculation = 20,
  /** DRG-21 Relative Discount/Surcharge (MO). In 2.6 to 2.9 only. */
  RelativeDiscountSurcharge = 21,
  /** DRG-22 Basic Charge (MO). In 2.6 to 2.9 only. */
  BasicCharge = 22,
  /** DRG-23 Total Charge (MO). In 2.6 to 2.9 only. */
  TotalCharge = 23,
  /** DRG-24 Discount/Surcharge (MO). In 2.6 to 2.9 only. */
  DiscountSurcharge = 24,
  /** DRG-25 Calculated Days (NM). In 2.6 to 2.9 only. */
  CalculatedDays = 25,
  /** DRG-26 Status Gender (CWE). In 2.6 to 2.9 only. */
  StatusGender = 26,
  /** DRG-27 Status Age (CWE). In 2.6 to 2.9 only. */
  StatusAge = 27,
  /** DRG-28 Status Length of Stay (CWE). In 2.6 to 2.9 only. */
  StatusLengthOfStay = 28,
  /** DRG-29 Status Same Day Flag (CWE). In 2.6 to 2.9 only. */
  StatusSameDayFlag = 29,
  /** DRG-30 Status Separation Mode (CWE). In 2.6 to 2.9 only. */
  StatusSeparationMode = 30,
  /** DRG-31 Status Weight at Birth (CWE). In 2.6 to 2.9 only. */
  StatusWeightAtBirth = 31,
  /** DRG-32 Status Respiration Minutes (CWE). In 2.6 to 2.9 only. */
  StatusRespirationMinutes = 32,
  /** DRG-33 Status Admission (CWE). In 2.6 to 2.9 only. */
  StatusAdmission = 33,
}
