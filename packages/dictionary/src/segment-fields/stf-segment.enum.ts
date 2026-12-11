/**
 * Field positions of the STF segment (Staff Identification), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum STFSegment {
  /** STF-1 Primary Key Value - STF (CWE). */
  PrimaryKeyValueSTF = 1,
  /** STF-2 Staff Identifier List (CX). */
  StaffIdentifierList = 2,
  /** STF-3 Staff Name (XPN). */
  StaffName = 3,
  /** STF-4 Staff Type (CWE). */
  StaffType = 4,
  /** STF-5 Administrative Sex (CWE). */
  AdministrativeSex = 5,
  /** STF-6 Date/Time of Birth (DTM). */
  DateTimeOfBirth = 6,
  /** STF-7 Active/Inactive Flag (ID). */
  ActiveInactiveFlag = 7,
  /** STF-8 Department (CWE). */
  Department = 8,
  /** STF-9 Hospital Service - STF (CWE). */
  HospitalServiceSTF = 9,
  /** STF-10 Phone (XTN). */
  Phone = 10,
  /** STF-11 Office/Home Address/Birthplace (XAD). */
  OfficeHomeAddressBirthplace = 11,
  /** STF-12 Institution Activation Date (DIN). */
  InstitutionActivationDate = 12,
  /** STF-13 Institution Inactivation Date (DIN). */
  InstitutionInactivationDate = 13,
  /** STF-14 Backup Person ID (CWE). */
  BackupPersonID = 14,
  /** STF-15 E-Mail Address (ST). */
  EMailAddress = 15,
  /** STF-16 Preferred Method of Contact (CWE). */
  PreferredMethodOfContact = 16,
  /** STF-17 Marital Status (CWE). In 2.3 to 2.9 only. */
  MaritalStatus = 17,
  /** STF-18 Job Title (ST). In 2.3 to 2.9 only. */
  JobTitle = 18,
  /** STF-19 Job Code/Class (JCC). In 2.3 to 2.9 only. */
  JobCodeClass = 19,
  /** STF-20 Employment Status Code (CWE). In 2.3 to 2.9 only. */
  EmploymentStatusCode = 20,
  /** STF-21 Additional Insured on Auto (ID). In 2.3 to 2.9 only. */
  AdditionalInsuredOnAuto = 21,
  /** STF-22 Driver's License Number - Staff (DLN). In 2.3 to 2.9 only. */
  DriverSLicenseNumberStaff = 22,
  /** STF-23 Copy Auto Ins (ID). In 2.3 to 2.9 only. */
  CopyAutoIns = 23,
  /** STF-24 Auto Ins Expires (DT). In 2.3 to 2.9 only. */
  AutoInsExpires = 24,
  /** STF-25 Date Last DMV Review (DT). In 2.3 to 2.9 only. */
  DateLastDMVReview = 25,
  /** STF-26 Date Next DMV Review (DT). In 2.3 to 2.9 only. */
  DateNextDMVReview = 26,
  /** STF-27 Race (CWE). In 2.4 to 2.9 only. */
  Race = 27,
  /** STF-28 Ethnic Group (CWE). In 2.4 to 2.9 only. */
  EthnicGroup = 28,
  /** STF-29 Re-activation Approval Indicator (ID). In 2.4 to 2.9 only. */
  ReActivationApprovalIndicator = 29,
  /** STF-30 Citizenship (CWE). In 2.5 to 2.9 only. */
  Citizenship = 30,
  /** STF-31 Date/Time of Death (DTM). In 2.5 to 2.9 only. */
  DateTimeOfDeath = 31,
  /** STF-32 Death Indicator (ID). In 2.5 to 2.9 only. */
  DeathIndicator = 32,
  /** STF-33 Institution Relationship Type Code (CWE). In 2.5 to 2.9 only. */
  InstitutionRelationshipTypeCode = 33,
  /** STF-34 Institution Relationship Period (DR). In 2.5 to 2.9 only. */
  InstitutionRelationshipPeriod = 34,
  /** STF-35 Expected Return Date (DT). In 2.5 to 2.9 only. */
  ExpectedReturnDate = 35,
  /** STF-36 Cost Center Code (CWE). In 2.5 to 2.9 only. */
  CostCenterCode = 36,
  /** STF-37 Generic Classification Indicator (ID). In 2.5 to 2.9 only. */
  GenericClassificationIndicator = 37,
  /** STF-38 Inactive Reason Code (CWE). In 2.5 to 2.9 only. */
  InactiveReasonCode = 38,
  /** STF-39 Generic resource type or category (CWE). In 2.6 to 2.9 only. */
  GenericResourceTypeOrCategory = 39,
  /** STF-40 Religion (CWE). In 2.7 to 2.9 only. */
  Religion = 40,
  /** STF-41 Signature (ED). In 2.7 to 2.9 only. */
  Signature = 41,
}
