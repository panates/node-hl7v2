/**
 * Field positions of the AUT segment (Authorization Information), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum AUTSegment {
  /** AUT-1 Authorizing Payor, Plan ID (CWE). */
  AuthorizingPayorPlanID = 1,
  /** AUT-2 Authorizing Payor, Company ID (CWE). */
  AuthorizingPayorCompanyID = 2,
  /** AUT-3 Authorizing Payor, Company Name (ST). */
  AuthorizingPayorCompanyName = 3,
  /** AUT-4 Authorization Effective Date (DTM). */
  AuthorizationEffectiveDate = 4,
  /** AUT-5 Authorization Expiration Date (DTM). */
  AuthorizationExpirationDate = 5,
  /** AUT-6 Authorization Identifier (EI). */
  AuthorizationIdentifier = 6,
  /** AUT-7 Reimbursement Limit (CP). */
  ReimbursementLimit = 7,
  /** AUT-8 Requested Number of Treatments (CQ). */
  RequestedNumberOfTreatments = 8,
  /** AUT-9 Authorized Number of Treatments (CQ). */
  AuthorizedNumberOfTreatments = 9,
  /** AUT-10 Process Date (DTM). */
  ProcessDate = 10,
  /** AUT-11 Requested Discipline(s) (CWE). In 2.7 to 2.9 only. */
  RequestedDiscipline = 11,
  /** AUT-12 Authorized Discipline(s) (CWE). In 2.7 to 2.9 only. */
  AuthorizedDiscipline = 12,
  /** AUT-13 Authorization Referral Type (CWE). In 2.8 to 2.9 only. */
  AuthorizationReferralType = 13,
  /** AUT-14 Approval Status (CWE). In 2.8 to 2.9 only. */
  ApprovalStatus = 14,
  /** AUT-15 Planned Treatment Stop Date (DTM). In 2.8 to 2.9 only. */
  PlannedTreatmentStopDate = 15,
  /** AUT-16 Clinical Service (CWE). In 2.8 to 2.9 only. */
  ClinicalService = 16,
  /** AUT-17 Reason Text (ST). In 2.8 to 2.9 only. */
  ReasonText = 17,
  /** AUT-18 Number of Authorized Treatments/Units (CQ). In 2.8 to 2.9 only. */
  NumberOfAuthorizedTreatmentsUnits = 18,
  /** AUT-19 Number of Used Treatments/Units (CQ). In 2.8 to 2.9 only. */
  NumberOfUsedTreatmentsUnits = 19,
  /** AUT-20 Number of Schedule Treatments/Units (CQ). In 2.8 to 2.9 only. */
  NumberOfScheduleTreatmentsUnits = 20,
  /** AUT-21 Encounter Type (CWE). In 2.8 to 2.9 only. */
  EncounterType = 21,
  /** AUT-22 Remaining Benefit Amount (MO). In 2.8 to 2.9 only. */
  RemainingBenefitAmount = 22,
  /** AUT-23 Authorized Provider (XON). In 2.8 to 2.9 only. */
  AuthorizedProvider = 23,
  /** AUT-24 Authorized Health Professional (XCN). In 2.8 to 2.9 only. */
  AuthorizedHealthProfessional = 24,
  /** AUT-25 Source Text (ST). In 2.8 to 2.9 only. */
  SourceText = 25,
  /** AUT-26 Source Date (DTM). In 2.8 to 2.9 only. */
  SourceDate = 26,
  /** AUT-27 Source Phone (XTN). In 2.8 to 2.9 only. */
  SourcePhone = 27,
  /** AUT-28 Comment (ST). In 2.8 to 2.9 only. */
  Comment = 28,
  /** AUT-29 Action Code (ID). In 2.8 to 2.9 only. */
  ActionCode = 29,
}
