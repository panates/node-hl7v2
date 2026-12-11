/**
 * Field positions of the RF1 segment (Referral Information), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum RF1Segment {
  /** RF1-1 Referral Status (CWE). */
  ReferralStatus = 1,
  /** RF1-2 Referral Priority (CWE). */
  ReferralPriority = 2,
  /** RF1-3 Referral Type (CWE). */
  ReferralType = 3,
  /** RF1-4 Referral Disposition (CWE). */
  ReferralDisposition = 4,
  /** RF1-5 Referral Category (CWE). */
  ReferralCategory = 5,
  /** RF1-6 Originating Referral Identifier (EI). */
  OriginatingReferralIdentifier = 6,
  /** RF1-7 Effective Date (DTM). */
  EffectiveDate = 7,
  /** RF1-8 Expiration Date (DTM). */
  ExpirationDate = 8,
  /** RF1-9 Process Date (DTM). */
  ProcessDate = 9,
  /** RF1-10 Referral Reason (CWE). */
  ReferralReason = 10,
  /** RF1-11 External Referral Identifier (EI). */
  ExternalReferralIdentifier = 11,
  /** RF1-12 Referral Documentation Completion Status (CWE). In 2.6 to 2.9 only. */
  ReferralDocumentationCompletionStatus = 12,
  /** RF1-13 Planned Treatment Stop Date (DTM). In 2.8 to 2.9 only. */
  PlannedTreatmentStopDate = 13,
  /** RF1-14 Referral Reason Text (ST). In 2.8 to 2.9 only. */
  ReferralReasonText = 14,
  /** RF1-15 Number of Authorized Treatments/Units (CQ). In 2.8 to 2.9 only. */
  NumberOfAuthorizedTreatmentsUnits = 15,
  /** RF1-16 Number of Used Treatments/Units (CQ). In 2.8 to 2.9 only. */
  NumberOfUsedTreatmentsUnits = 16,
  /** RF1-17 Number of Schedule Treatments/Units (CQ). In 2.8 to 2.9 only. */
  NumberOfScheduleTreatmentsUnits = 17,
  /** RF1-18 Remaining Benefit Amount (MO). In 2.8, 2.8.2 to 2.9 only. */
  RemainingBenefitAmount = 18,
  /** RF1-19 Authorized Provider (XON). In 2.8 to 2.9 only. */
  AuthorizedProvider = 19,
  /** RF1-20 Authorized Health Professional (XCN). In 2.8 to 2.9 only. */
  AuthorizedHealthProfessional = 20,
  /** RF1-21 Source Text (ST). In 2.8 to 2.9 only. */
  SourceText = 21,
  /** RF1-22 Source Date (DTM). In 2.8 to 2.9 only. */
  SourceDate = 22,
  /** RF1-23 Source Phone (XTN). In 2.8 to 2.9 only. */
  SourcePhone = 23,
  /** RF1-24 Comment (ST). In 2.8 to 2.9 only. */
  Comment = 24,
  /** RF1-25 Action Code (ID). In 2.8 to 2.9 only. */
  ActionCode = 25,
}
