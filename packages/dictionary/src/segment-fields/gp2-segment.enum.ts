/**
 * Field positions of the GP2 segment (Grouping/Reimbursement - Procedure Line Item), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum GP2Segment {
  /** GP2-1 Revenue Code (CWE). */
  RevenueCode = 1,
  /** GP2-2 Number of Service Units (NM). */
  NumberOfServiceUnits = 2,
  /** GP2-3 Charge (CP). */
  Charge = 3,
  /** GP2-4 Reimbursement Action Code (CWE). */
  ReimbursementActionCode = 4,
  /** GP2-5 Denial or Rejection Code (CWE). */
  DenialOrRejectionCode = 5,
  /** GP2-6 OCE Edit Code (CWE). */
  OCEEditCode = 6,
  /** GP2-7 Ambulatory Payment Classification Code (CWE). */
  AmbulatoryPaymentClassificationCode = 7,
  /** GP2-8 Modifier Edit Code (CWE). */
  ModifierEditCode = 8,
  /** GP2-9 Payment Adjustment Code (CWE). */
  PaymentAdjustmentCode = 9,
  /** GP2-10 Packaging Status Code (CWE). */
  PackagingStatusCode = 10,
  /** GP2-11 Expected CMS Payment Amount (CP). */
  ExpectedCMSPaymentAmount = 11,
  /** GP2-12 Reimbursement Type Code (CWE). */
  ReimbursementTypeCode = 12,
  /** GP2-13 Co-Pay Amount (CP). */
  CoPayAmount = 13,
  /** GP2-14 Pay Rate per Service Unit (NM). */
  PayRatePerServiceUnit = 14,
}
