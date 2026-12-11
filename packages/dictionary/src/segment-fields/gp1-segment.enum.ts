/**
 * Field positions of the GP1 segment (Grouping/Reimbursement - Visit), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum GP1Segment {
  /** GP1-1 Type of Bill Code (CWE). */
  TypeOfBillCode = 1,
  /** GP1-2 Revenue Code (CWE). */
  RevenueCode = 2,
  /** GP1-3 Overall Claim Disposition Code (CWE). */
  OverallClaimDispositionCode = 3,
  /** GP1-4 OCE Edits per Visit Code (CWE). */
  OCEEditsPerVisitCode = 4,
  /** GP1-5 Outlier Cost (CP). */
  OutlierCost = 5,
}
