/**
 * Field positions of the NK1 segment (Next of Kin / Associated Parties), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum NK1Segment {
  /** NK1-1 Set ID - NK1 (SI). */
  SetID = 1,
  /** NK1-2 Name (XPN). */
  Name = 2,
  /** NK1-3 Relationship (CWE). */
  Relationship = 3,
  /** NK1-4 Address (XAD). */
  Address = 4,
  /** NK1-5 Phone Number (XTN). In 2.1 to 2.8.2 only. */
  PhoneNumber = 5,
  /** NK1-6 Business Phone Number (XTN). In 2.2 to 2.8.2 only. */
  BusinessPhoneNumber = 6,
  /** NK1-7 Contact Role (CWE). In 2.2 to 2.9 only. */
  ContactRole = 7,
  /** NK1-8 Start Date (DT). In 2.2 to 2.9 only. */
  StartDate = 8,
  /** NK1-9 End Date (DT). In 2.2 to 2.9 only. */
  EndDate = 9,
  /** NK1-10 Next of Kin / Associated Parties Job Title (ST). In 2.2 to 2.9 only. */
  NextOfKinAssociatedPartiesJobTitle = 10,
  /** NK1-11 Next of Kin / Associated Parties Job Code/Class (JCC). In 2.2 to 2.9 only. */
  NextOfKinAssociatedPartiesJobCodeClass = 11,
  /** NK1-12 Next of Kin / Associated Parties Employee Number (CX). In 2.2 to 2.9 only. */
  NextOfKinAssociatedPartiesEmployeeNumber = 12,
  /** NK1-13 Organization Name - NK1 (XON). In 2.2 to 2.9 only. */
  OrganizationNameNK1 = 13,
  /** NK1-14 Marital Status (CWE). In 2.3 to 2.9 only. */
  MaritalStatus = 14,
  /** NK1-15 Administrative Sex (CWE). In 2.3 to 2.9 only. */
  AdministrativeSex = 15,
  /** NK1-16 Date/Time of Birth (DTM). In 2.3 to 2.9 only. */
  DateTimeOfBirth = 16,
  /** NK1-17 Living Dependency (CWE). In 2.3 to 2.9 only. */
  LivingDependency = 17,
  /** NK1-18 Ambulatory Status (CWE). In 2.3 to 2.9 only. */
  AmbulatoryStatus = 18,
  /** NK1-19 Citizenship (CWE). In 2.3 to 2.9 only. */
  Citizenship = 19,
  /** NK1-20 Primary Language (CWE). In 2.3 to 2.9 only. */
  PrimaryLanguage = 20,
  /** NK1-21 Living Arrangement (CWE). In 2.3 to 2.9 only. */
  LivingArrangement = 21,
  /** NK1-22 Publicity Code (CWE). In 2.3 to 2.9 only. */
  PublicityCode = 22,
  /** NK1-23 Protection Indicator (ID). In 2.3 to 2.9 only. */
  ProtectionIndicator = 23,
  /** NK1-24 Student Indicator (CWE). In 2.3 to 2.9 only. */
  StudentIndicator = 24,
  /** NK1-25 Religion (CWE). In 2.3 to 2.9 only. */
  Religion = 25,
  /** NK1-26 Mother's Maiden Name (XPN). In 2.3 to 2.9 only. */
  MotherSMaidenName = 26,
  /** NK1-27 Nationality (CWE). In 2.3 to 2.9 only. */
  Nationality = 27,
  /** NK1-28 Ethnic Group (CWE). In 2.3 to 2.9 only. */
  EthnicGroup = 28,
  /** NK1-29 Contact Reason (CWE). In 2.3 to 2.9 only. */
  ContactReason = 29,
  /** NK1-30 Contact Person's Name (XPN). In 2.3 to 2.9 only. */
  ContactPersonSName = 30,
  /** NK1-31 Contact Person's Telephone Number (XTN). In 2.3 to 2.8.2 only. */
  ContactPersonSTelephoneNumber = 31,
  /** NK1-32 Contact Person's Address (XAD). In 2.3 to 2.9 only. */
  ContactPersonSAddress = 32,
  /** NK1-33 Next of Kin/Associated Party's Identifiers (CX). In 2.3 to 2.9 only. */
  NextOfKinAssociatedPartySIdentifiers = 33,
  /** NK1-34 Job Status (CWE). In 2.3 to 2.9 only. */
  JobStatus = 34,
  /** NK1-35 Race (CWE). In 2.3 to 2.9 only. */
  Race = 35,
  /** NK1-36 Handicap (CWE). In 2.3 to 2.9 only. */
  Handicap = 36,
  /** NK1-37 Contact Person Social Security Number (ST). In 2.3 to 2.9 only. */
  ContactPersonSocialSecurityNumber = 37,
  /** NK1-38 Next of Kin Birth Place (ST). In 2.5 to 2.9 only. */
  NextOfKinBirthPlace = 38,
  /** NK1-39 VIP Indicator (CWE). In 2.5 to 2.9 only. */
  VIPIndicator = 39,
  /** NK1-40 Next of Kin Telecommunication Information (XTN). In 2.7 to 2.9 only. */
  NextOfKinTelecommunicationInformation = 40,
  /** NK1-41 Contact Person's Telecommunication Information (XTN). In 2.7 to 2.9 only. */
  ContactPersonSTelecommunicationInformation = 41,
}
