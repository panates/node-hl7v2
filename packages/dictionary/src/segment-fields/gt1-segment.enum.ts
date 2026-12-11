/**
 * Field positions of the GT1 segment (Guarantor), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum GT1Segment {
  /** GT1-1 Set ID - GT1 (SI). */
  SetID = 1,
  /** GT1-2 Guarantor Number (CX). */
  GuarantorNumber = 2,
  /** GT1-3 Guarantor Name (XPN). */
  GuarantorName = 3,
  /** GT1-4 Guarantor Spouse Name (XPN). */
  GuarantorSpouseName = 4,
  /** GT1-5 Guarantor Address (XAD). */
  GuarantorAddress = 5,
  /** GT1-6 Guarantor Ph Num - Home (XTN). */
  GuarantorPhNumHome = 6,
  /** GT1-7 Guarantor Ph Num - Business (XTN). */
  GuarantorPhNumBusiness = 7,
  /** GT1-8 Guarantor Date/Time Of Birth (DTM). */
  GuarantorDateTimeOfBirth = 8,
  /** GT1-9 Guarantor Administrative Sex (CWE). */
  GuarantorAdministrativeSex = 9,
  /** GT1-10 Guarantor Type (CWE). */
  GuarantorType = 10,
  /** GT1-11 Guarantor Relationship (CWE). */
  GuarantorRelationship = 11,
  /** GT1-12 Guarantor SSN (ST). */
  GuarantorSSN = 12,
  /** GT1-13 Guarantor Date - Begin (DT). */
  GuarantorDateBegin = 13,
  /** GT1-14 Guarantor Date - End (DT). */
  GuarantorDateEnd = 14,
  /** GT1-15 Guarantor Priority (NM). */
  GuarantorPriority = 15,
  /** GT1-16 Guarantor Employer Name (XPN). */
  GuarantorEmployerName = 16,
  /** GT1-17 Guarantor Employer Address (XAD). */
  GuarantorEmployerAddress = 17,
  /** GT1-18 Guarantor Employer Phone Number (XTN). */
  GuarantorEmployerPhoneNumber = 18,
  /** GT1-19 Guarantor Employee ID Number (CX). */
  GuarantorEmployeeIDNumber = 19,
  /** GT1-20 Guarantor Employment Status (CWE). */
  GuarantorEmploymentStatus = 20,
  /** GT1-21 Guarantor Organization Name (XON). In 2.2 to 2.9 only. */
  GuarantorOrganizationName = 21,
  /** GT1-22 Guarantor Billing Hold Flag (ID). In 2.3 to 2.9 only. */
  GuarantorBillingHoldFlag = 22,
  /** GT1-23 Guarantor Credit Rating Code (CWE). In 2.3 to 2.9 only. */
  GuarantorCreditRatingCode = 23,
  /** GT1-24 Guarantor Death Date And Time (DTM). In 2.3 to 2.9 only. */
  GuarantorDeathDateAndTime = 24,
  /** GT1-25 Guarantor Death Flag (ID). In 2.3 to 2.9 only. */
  GuarantorDeathFlag = 25,
  /** GT1-26 Guarantor Charge Adjustment Code (CWE). In 2.3 to 2.9 only. */
  GuarantorChargeAdjustmentCode = 26,
  /** GT1-27 Guarantor Household Annual Income (CP). In 2.3 to 2.9 only. */
  GuarantorHouseholdAnnualIncome = 27,
  /** GT1-28 Guarantor Household Size (NM). In 2.3 to 2.9 only. */
  GuarantorHouseholdSize = 28,
  /** GT1-29 Guarantor Employer ID Number (CX). In 2.3 to 2.9 only. */
  GuarantorEmployerIDNumber = 29,
  /** GT1-30 Guarantor Marital Status Code (CWE). In 2.3 to 2.9 only. */
  GuarantorMaritalStatusCode = 30,
  /** GT1-31 Guarantor Hire Effective Date (DT). In 2.3 to 2.9 only. */
  GuarantorHireEffectiveDate = 31,
  /** GT1-32 Employment Stop Date (DT). In 2.3 to 2.9 only. */
  EmploymentStopDate = 32,
  /** GT1-33 Living Dependency (CWE). In 2.3 to 2.9 only. */
  LivingDependency = 33,
  /** GT1-34 Ambulatory Status (CWE). In 2.3 to 2.9 only. */
  AmbulatoryStatus = 34,
  /** GT1-35 Citizenship (CWE). In 2.3 to 2.9 only. */
  Citizenship = 35,
  /** GT1-36 Primary Language (CWE). In 2.3 to 2.9 only. */
  PrimaryLanguage = 36,
  /** GT1-37 Living Arrangement (CWE). In 2.3 to 2.9 only. */
  LivingArrangement = 37,
  /** GT1-38 Publicity Code (CWE). In 2.3 to 2.9 only. */
  PublicityCode = 38,
  /** GT1-39 Protection Indicator (ID). In 2.3 to 2.9 only. */
  ProtectionIndicator = 39,
  /** GT1-40 Student Indicator (CWE). In 2.3 to 2.9 only. */
  StudentIndicator = 40,
  /** GT1-41 Religion (CWE). In 2.3 to 2.9 only. */
  Religion = 41,
  /** GT1-42 Mother's Maiden Name (XPN). In 2.3 to 2.9 only. */
  MotherSMaidenName = 42,
  /** GT1-43 Nationality (CWE). In 2.3 to 2.9 only. */
  Nationality = 43,
  /** GT1-44 Ethnic Group (CWE). In 2.3 to 2.9 only. */
  EthnicGroup = 44,
  /** GT1-45 Contact Person's Name (XPN). In 2.3 to 2.9 only. */
  ContactPersonSName = 45,
  /** GT1-46 Contact Person's Telephone Number (XTN). In 2.3 to 2.9 only. */
  ContactPersonSTelephoneNumber = 46,
  /** GT1-47 Contact Reason (CWE). In 2.3 to 2.9 only. */
  ContactReason = 47,
  /** GT1-48 Contact Relationship (CWE). In 2.3 to 2.9 only. */
  ContactRelationship = 48,
  /** GT1-49 Job Title (ST). In 2.3 to 2.9 only. */
  JobTitle = 49,
  /** GT1-50 Job Code/Class (JCC). In 2.3 to 2.9 only. */
  JobCodeClass = 50,
  /** GT1-51 Guarantor Employer's Organization Name (XON). In 2.3 to 2.9 only. */
  GuarantorEmployerSOrganizationName = 51,
  /** GT1-52 Handicap (CWE). In 2.3 to 2.9 only. */
  Handicap = 52,
  /** GT1-53 Job Status (CWE). In 2.3 to 2.9 only. */
  JobStatus = 53,
  /** GT1-54 Guarantor Financial Class (FC). In 2.3 to 2.9 only. */
  GuarantorFinancialClass = 54,
  /** GT1-55 Guarantor Race (CWE). In 2.3 to 2.9 only. */
  GuarantorRace = 55,
  /** GT1-56 Guarantor Birth Place (ST). In 2.5 to 2.9 only. */
  GuarantorBirthPlace = 56,
  /** GT1-57 VIP Indicator (CWE). In 2.5 to 2.9 only. */
  VIPIndicator = 57,
}
