/**
 * Field positions of the IN2 segment (Insurance Additional Information), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum IN2Segment {
  /** IN2-1 Insured's Employee ID (CX). */
  InsuredSEmployeeID = 1,
  /** IN2-2 Insured's Social Security Number (ST). */
  InsuredSSocialSecurityNumber = 2,
  /** IN2-3 Insured's Employer's Name and ID (XCN). */
  InsuredSEmployerSNameAndID = 3,
  /** IN2-4 Employer Information Data (CWE). */
  EmployerInformationData = 4,
  /** IN2-5 Mail Claim Party (CWE). */
  MailClaimParty = 5,
  /** IN2-6 Medicare Health Ins Card Number (ST). */
  MedicareHealthInsCardNumber = 6,
  /** IN2-7 Medicaid Case Name (XPN). */
  MedicaidCaseName = 7,
  /** IN2-8 Medicaid Case Number (ST). */
  MedicaidCaseNumber = 8,
  /** IN2-9 Military Sponsor Name (XPN). */
  MilitarySponsorName = 9,
  /** IN2-10 Military ID Number (ST). */
  MilitaryIDNumber = 10,
  /** IN2-11 Dependent Of Military Recipient (CWE). */
  DependentOfMilitaryRecipient = 11,
  /** IN2-12 Military Organization (ST). */
  MilitaryOrganization = 12,
  /** IN2-13 Military Station (ST). */
  MilitaryStation = 13,
  /** IN2-14 Military Service (CWE). */
  MilitaryService = 14,
  /** IN2-15 Military Rank/Grade (CWE). */
  MilitaryRankGrade = 15,
  /** IN2-16 Military Status (CWE). */
  MilitaryStatus = 16,
  /** IN2-17 Military Retire Date (DT). */
  MilitaryRetireDate = 17,
  /** IN2-18 Military Non-Avail Cert On File (ID). */
  MilitaryNonAvailCertOnFile = 18,
  /** IN2-19 Baby Coverage (ID). */
  BabyCoverage = 19,
  /** IN2-20 Combine Baby Bill (ID). */
  CombineBabyBill = 20,
  /** IN2-21 Blood Deductible (ST). */
  BloodDeductible = 21,
  /** IN2-22 Special Coverage Approval Name (XPN). */
  SpecialCoverageApprovalName = 22,
  /** IN2-23 Special Coverage Approval Title (ST). */
  SpecialCoverageApprovalTitle = 23,
  /** IN2-24 Non-Covered Insurance Code (CWE). */
  NonCoveredInsuranceCode = 24,
  /** IN2-25 Payor ID (CX). */
  PayorID = 25,
  /** IN2-26 Payor Subscriber ID (CX). */
  PayorSubscriberID = 26,
  /** IN2-27 Eligibility Source (CWE). */
  EligibilitySource = 27,
  /** IN2-28 Room Coverage Type/Amount (RMC). */
  RoomCoverageTypeAmount = 28,
  /** IN2-29 Policy Type/Amount (PTA). */
  PolicyTypeAmount = 29,
  /** IN2-30 Daily Deductible (DDI). */
  DailyDeductible = 30,
  /** IN2-31 Living Dependency (CWE). In 2.3 to 2.9 only. */
  LivingDependency = 31,
  /** IN2-32 Ambulatory Status (CWE). In 2.3 to 2.9 only. */
  AmbulatoryStatus = 32,
  /** IN2-33 Citizenship (CWE). In 2.3 to 2.9 only. */
  Citizenship = 33,
  /** IN2-34 Primary Language (CWE). In 2.3 to 2.9 only. */
  PrimaryLanguage = 34,
  /** IN2-35 Living Arrangement (CWE). In 2.3 to 2.9 only. */
  LivingArrangement = 35,
  /** IN2-36 Publicity Code (CWE). In 2.3 to 2.9 only. */
  PublicityCode = 36,
  /** IN2-37 Protection Indicator (ID). In 2.3 to 2.9 only. */
  ProtectionIndicator = 37,
  /** IN2-38 Student Indicator (CWE). In 2.3 to 2.9 only. */
  StudentIndicator = 38,
  /** IN2-39 Religion (CWE). In 2.3 to 2.9 only. */
  Religion = 39,
  /** IN2-40 Mother's Maiden Name (XPN). In 2.3 to 2.9 only. */
  MotherSMaidenName = 40,
  /** IN2-41 Nationality (CWE). In 2.3 to 2.9 only. */
  Nationality = 41,
  /** IN2-42 Ethnic Group (CWE). In 2.3 to 2.9 only. */
  EthnicGroup = 42,
  /** IN2-43 Marital Status (CWE). In 2.3 to 2.9 only. */
  MaritalStatus = 43,
  /** IN2-44 Insured's Employment Start Date (DT). In 2.3 to 2.9 only. */
  InsuredSEmploymentStartDate = 44,
  /** IN2-45 Employment Stop Date (DT). In 2.3 to 2.9 only. */
  EmploymentStopDate = 45,
  /** IN2-46 Job Title (ST). In 2.3 to 2.9 only. */
  JobTitle = 46,
  /** IN2-47 Job Code/Class (JCC). In 2.3 to 2.9 only. */
  JobCodeClass = 47,
  /** IN2-48 Job Status (CWE). In 2.3 to 2.9 only. */
  JobStatus = 48,
  /** IN2-49 Employer Contact Person Name (XPN). In 2.3 to 2.9 only. */
  EmployerContactPersonName = 49,
  /** IN2-50 Employer Contact Person Phone Number (XTN). In 2.3 to 2.9 only. */
  EmployerContactPersonPhoneNumber = 50,
  /** IN2-51 Employer Contact Reason (CWE). In 2.3 to 2.9 only. */
  EmployerContactReason = 51,
  /** IN2-52 Insured's Contact Person's Name (XPN). In 2.3 to 2.9 only. */
  InsuredSContactPersonSName = 52,
  /** IN2-53 Insured's Contact Person Phone Number (XTN). In 2.3 to 2.9 only. */
  InsuredSContactPersonPhoneNumber = 53,
  /** IN2-54 Insured's Contact Person Reason (CWE). In 2.3 to 2.9 only. */
  InsuredSContactPersonReason = 54,
  /** IN2-55 Relationship to the Patient Start Date (DT). In 2.3 to 2.9 only. */
  RelationshipToThePatientStartDate = 55,
  /** IN2-56 Relationship to the Patient Stop Date (DT). In 2.3 to 2.9 only. */
  RelationshipToThePatientStopDate = 56,
  /** IN2-57 Insurance Co Contact Reason (CWE). In 2.3 to 2.9 only. */
  InsuranceCoContactReason = 57,
  /** IN2-58 Insurance Co Contact Phone Number (XTN). In 2.3 to 2.9 only. */
  InsuranceCoContactPhoneNumber = 58,
  /** IN2-59 Policy Scope (CWE). In 2.3 to 2.9 only. */
  PolicyScope = 59,
  /** IN2-60 Policy Source (CWE). In 2.3 to 2.9 only. */
  PolicySource = 60,
  /** IN2-61 Patient Member Number (CX). In 2.3 to 2.9 only. */
  PatientMemberNumber = 61,
  /** IN2-62 Guarantor's Relationship to Insured (CWE). In 2.3 to 2.9 only. */
  GuarantorSRelationshipToInsured = 62,
  /** IN2-63 Insured's Phone Number - Home (XTN). In 2.3 to 2.9 only. */
  InsuredSPhoneNumberHome = 63,
  /** IN2-64 Insured's Employer Phone Number (XTN). In 2.3 to 2.9 only. */
  InsuredSEmployerPhoneNumber = 64,
  /** IN2-65 Military Handicapped Program (CWE). In 2.3 to 2.9 only. */
  MilitaryHandicappedProgram = 65,
  /** IN2-66 Suspend Flag (ID). In 2.3 to 2.9 only. */
  SuspendFlag = 66,
  /** IN2-67 Copay Limit Flag (ID). In 2.3 to 2.9 only. */
  CopayLimitFlag = 67,
  /** IN2-68 Stoploss Limit Flag (ID). In 2.3 to 2.9 only. */
  StoplossLimitFlag = 68,
  /** IN2-69 Insured Organization Name and ID (XON). In 2.3 to 2.9 only. */
  InsuredOrganizationNameAndID = 69,
  /** IN2-70 Insured Employer Organization Name and ID (XON). In 2.3 to 2.9 only. */
  InsuredEmployerOrganizationNameAndID = 70,
  /** IN2-71 Race (CWE). In 2.3 to 2.9 only. */
  Race = 71,
  /** IN2-72 Patient's Relationship to Insured (CWE). In 2.3 to 2.9 only. */
  PatientSRelationshipToInsured = 72,
  /** IN2-73 Co-Pay Amount (CP). In 2.9 only. */
  CoPayAmount = 73,
}
