/**
 * Field positions of the IN1 segment (Insurance), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum IN1Segment {
  /** IN1-1 Set ID - IN1 (SI). */
  SetID = 1,
  /** IN1-2 Health Plan ID (CWE). */
  HealthPlanID = 2,
  /** IN1-3 Insurance Company ID (CX). */
  InsuranceCompanyID = 3,
  /** IN1-4 Insurance Company Name (XON). */
  InsuranceCompanyName = 4,
  /** IN1-5 Insurance Company Address (XAD). */
  InsuranceCompanyAddress = 5,
  /** IN1-6 Insurance Co Contact Person (XPN). */
  InsuranceCoContactPerson = 6,
  /** IN1-7 Insurance Co Phone Number (XTN). */
  InsuranceCoPhoneNumber = 7,
  /** IN1-8 Group Number (ST). */
  GroupNumber = 8,
  /** IN1-9 Group Name (XON). */
  GroupName = 9,
  /** IN1-10 Insured's Group Emp ID (CX). */
  InsuredSGroupEmpID = 10,
  /** IN1-11 Insured's Group Emp Name (XON). */
  InsuredSGroupEmpName = 11,
  /** IN1-12 Plan Effective Date (DT). */
  PlanEffectiveDate = 12,
  /** IN1-13 Plan Expiration Date (DT). */
  PlanExpirationDate = 13,
  /** IN1-14 Authorization Information (AUI). */
  AuthorizationInformation = 14,
  /** IN1-15 Plan Type (CWE). */
  PlanType = 15,
  /** IN1-16 Name Of Insured (XPN). */
  NameOfInsured = 16,
  /** IN1-17 Insured's Relationship To Patient (CWE). */
  InsuredSRelationshipToPatient = 17,
  /** IN1-18 Insured's Date Of Birth (DTM). */
  InsuredSDateOfBirth = 18,
  /** IN1-19 Insured's Address (XAD). */
  InsuredSAddress = 19,
  /** IN1-20 Assignment Of Benefits (CWE). */
  AssignmentOfBenefits = 20,
  /** IN1-21 Coordination Of Benefits (CWE). */
  CoordinationOfBenefits = 21,
  /** IN1-22 Coord Of Ben. Priority (ST). */
  CoordOfBenPriority = 22,
  /** IN1-23 Notice Of Admission Flag (ID). */
  NoticeOfAdmissionFlag = 23,
  /** IN1-24 Notice Of Admission Date (DT). */
  NoticeOfAdmissionDate = 24,
  /** IN1-25 Report Of Eligibility Flag (ID). */
  ReportOfEligibilityFlag = 25,
  /** IN1-26 Report Of Eligibility Date (DT). */
  ReportOfEligibilityDate = 26,
  /** IN1-27 Release Information Code (CWE). */
  ReleaseInformationCode = 27,
  /** IN1-28 Pre-Admit Cert (PAC) (ST). */
  PreAdmitCert = 28,
  /** IN1-29 Verification Date/Time (DTM). */
  VerificationDateTime = 29,
  /** IN1-30 Verification By (XCN). */
  VerificationBy = 30,
  /** IN1-31 Type Of Agreement Code (CWE). */
  TypeOfAgreementCode = 31,
  /** IN1-32 Billing Status (CWE). */
  BillingStatus = 32,
  /** IN1-33 Lifetime Reserve Days (NM). */
  LifetimeReserveDays = 33,
  /** IN1-34 Delay Before L.R. Day (NM). */
  DelayBeforeLRDay = 34,
  /** IN1-35 Company Plan Code (CWE). */
  CompanyPlanCode = 35,
  /** IN1-36 Policy Number (ST). */
  PolicyNumber = 36,
  /** IN1-37 Policy Deductible (CP). */
  PolicyDeductible = 37,
  /** IN1-38 Policy Limit - Amount (CP). In 2.1 to 2.5.1 only. */
  PolicyLimitAmount = 38,
  /** IN1-39 Policy Limit - Days (NM). */
  PolicyLimitDays = 39,
  /** IN1-40 Room Rate - Semi-Private (CP). In 2.1 to 2.5.1 only. */
  RoomRateSemiPrivate = 40,
  /** IN1-41 Room Rate - Private (CP). In 2.1 to 2.5.1 only. */
  RoomRatePrivate = 41,
  /** IN1-42 Insured's Employment Status (CWE). */
  InsuredSEmploymentStatus = 42,
  /** IN1-43 Insured's Administrative Sex (CWE). */
  InsuredSAdministrativeSex = 43,
  /** IN1-44 Insured's Employer's Address (XAD). */
  InsuredSEmployerSAddress = 44,
  /** IN1-45 Verification Status (ST). In 2.2 to 2.9 only. */
  VerificationStatus = 45,
  /** IN1-46 Prior Insurance Plan ID (CWE). In 2.2 to 2.9 only. */
  PriorInsurancePlanID = 46,
  /** IN1-47 Coverage Type (CWE). In 2.3 to 2.9 only. */
  CoverageType = 47,
  /** IN1-48 Handicap (CWE). In 2.3 to 2.9 only. */
  Handicap = 48,
  /** IN1-49 Insured's ID Number (CX). In 2.3 to 2.9 only. */
  InsuredSIDNumber = 49,
  /** IN1-50 Signature Code (CWE). In 2.5 to 2.9 only. */
  SignatureCode = 50,
  /** IN1-51 Signature Code Date (DT). In 2.5 to 2.9 only. */
  SignatureCodeDate = 51,
  /** IN1-52 Insured's Birth Place (ST). In 2.5 to 2.9 only. */
  InsuredSBirthPlace = 52,
  /** IN1-53 VIP Indicator (CWE). In 2.5 to 2.9 only. */
  VIPIndicator = 53,
  /** IN1-54 External Health Plan Identifiers (CX). In 2.7 to 2.9 only. */
  ExternalHealthPlanIdentifiers = 54,
  /** IN1-55 Insurance Action Code (ID). In 2.8 to 2.9 only. */
  InsuranceActionCode = 55,
}
