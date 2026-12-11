/**
 * Field positions of the IN3 segment (Insurance Additional Information, Certification), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum IN3Segment {
  /** IN3-1 Set ID - IN3 (SI). */
  SetID = 1,
  /** IN3-2 Certification Number (CX). */
  CertificationNumber = 2,
  /** IN3-3 Certified By (XCN). */
  CertifiedBy = 3,
  /** IN3-4 Certification Required (ID). */
  CertificationRequired = 4,
  /** IN3-5 Penalty (MOP). */
  Penalty = 5,
  /** IN3-6 Certification Date/Time (DTM). */
  CertificationDateTime = 6,
  /** IN3-7 Certification Modify Date/Time (DTM). */
  CertificationModifyDateTime = 7,
  /** IN3-8 Operator (XCN). */
  Operator = 8,
  /** IN3-9 Certification Begin Date (DT). */
  CertificationBeginDate = 9,
  /** IN3-10 Certification End Date (DT). */
  CertificationEndDate = 10,
  /** IN3-11 Days (DTN). */
  Days = 11,
  /** IN3-12 Non-Concur Code/Description (CWE). */
  NonConcurCodeDescription = 12,
  /** IN3-13 Non-Concur Effective Date/Time (DTM). */
  NonConcurEffectiveDateTime = 13,
  /** IN3-14 Physician Reviewer (XCN). */
  PhysicianReviewer = 14,
  /** IN3-15 Certification Contact (ST). */
  CertificationContact = 15,
  /** IN3-16 Certification Contact Phone Number (XTN). */
  CertificationContactPhoneNumber = 16,
  /** IN3-17 Appeal Reason (CWE). */
  AppealReason = 17,
  /** IN3-18 Certification Agency (CWE). */
  CertificationAgency = 18,
  /** IN3-19 Certification Agency Phone Number (XTN). */
  CertificationAgencyPhoneNumber = 19,
  /** IN3-20 Pre-Certification Requirement (ICD). */
  PreCertificationRequirement = 20,
  /** IN3-21 Case Manager (ST). */
  CaseManager = 21,
  /** IN3-22 Second Opinion Date (DT). */
  SecondOpinionDate = 22,
  /** IN3-23 Second Opinion Status (CWE). */
  SecondOpinionStatus = 23,
  /** IN3-24 Second Opinion Documentation Received (CWE). */
  SecondOpinionDocumentationReceived = 24,
  /** IN3-25 Second Opinion Physician (XCN). */
  SecondOpinionPhysician = 25,
  /** IN3-26 Certification Type (CWE). In 2.8 to 2.9 only. */
  CertificationType = 26,
  /** IN3-27 Certification Category (CWE). In 2.8 to 2.9 only. */
  CertificationCategory = 27,
  /** IN3-28 Online Verification Date/Time (DTM). In 2.9 only. */
  OnlineVerificationDateTime = 28,
  /** IN3-29 Online Verification Result (CWE). In 2.9 only. */
  OnlineVerificationResult = 29,
  /** IN3-30 Online Verification Result Error Code (CWE). In 2.9 only. */
  OnlineVerificationResultErrorCode = 30,
  /** IN3-31 Online Verification Result Check Digit (ST). In 2.9 only. */
  OnlineVerificationResultCheckDigit = 31,
}
