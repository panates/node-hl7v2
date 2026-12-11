/**
 * Field positions of the PID segment (Patient Identification), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum PIDSegment {
  /** PID-1 Set ID - PID (SI). */
  SetID = 1,
  /** PID-2 Patient ID (CX). In 2.1 to 2.6 only. */
  PatientID = 2,
  /** PID-3 Patient Identifier List (CX). */
  PatientIdentifierList = 3,
  /** PID-4 Alternate Patient ID - PID (CX). In 2.1 to 2.6 only. */
  AlternatePatientID = 4,
  /** PID-5 Patient Name (XPN). */
  PatientName = 5,
  /** PID-6 Mother's Maiden Name (XPN). */
  MotherSMaidenName = 6,
  /** PID-7 Date/Time of Birth (DTM). */
  DateTimeOfBirth = 7,
  /** PID-8 Administrative Sex (CWE). */
  AdministrativeSex = 8,
  /** PID-9 Patient Alias (XPN). In 2.1 to 2.6 only. */
  PatientAlias = 9,
  /** PID-10 Race (CWE). */
  Race = 10,
  /** PID-11 Patient Address (XAD). */
  PatientAddress = 11,
  /** PID-12 County Code (IS). In 2.1 to 2.6 only. */
  CountyCode = 12,
  /** PID-13 Phone Number - Home (XTN). In 2.1 to 2.8.2 only. */
  PhoneNumberHome = 13,
  /** PID-14 Phone Number - Business (XTN). In 2.1 to 2.8.2 only. */
  PhoneNumberBusiness = 14,
  /** PID-15 Primary Language (CWE). */
  PrimaryLanguage = 15,
  /** PID-16 Marital Status (CWE). */
  MaritalStatus = 16,
  /** PID-17 Religion (CWE). */
  Religion = 17,
  /** PID-18 Patient Account Number (CX). */
  PatientAccountNumber = 18,
  /** PID-19 SSN Number - Patient (ST). In 2.1 to 2.6 only. */
  SSNNumberPatient = 19,
  /** PID-20 Driver's License Number - Patient (DLN). In 2.1 to 2.6 only. */
  DriverSLicenseNumberPatient = 20,
  /** PID-21 Mother's Identifier (CX). In 2.2 to 2.9 only. */
  MotherSIdentifier = 21,
  /** PID-22 Ethnic Group (CWE). In 2.2 to 2.9 only. */
  EthnicGroup = 22,
  /** PID-23 Birth Place (ST). In 2.2 to 2.9 only. */
  BirthPlace = 23,
  /** PID-24 Multiple Birth Indicator (ID). In 2.2 to 2.9 only. */
  MultipleBirthIndicator = 24,
  /** PID-25 Birth Order (NM). In 2.2 to 2.9 only. */
  BirthOrder = 25,
  /** PID-26 Citizenship (CWE). In 2.2 to 2.9 only. */
  Citizenship = 26,
  /** PID-27 Veterans Military Status (CWE). In 2.2 to 2.9 only. */
  VeteransMilitaryStatus = 27,
  /** PID-28 Nationality (CWE). In 2.3 to 2.6 only. */
  Nationality = 28,
  /** PID-29 Patient Death Date and Time (DTM). In 2.3 to 2.9 only. */
  PatientDeathDateAndTime = 29,
  /** PID-30 Patient Death Indicator (ID). In 2.3 to 2.9 only. */
  PatientDeathIndicator = 30,
  /** PID-31 Identity Unknown Indicator (ID). In 2.4 to 2.9 only. */
  IdentityUnknownIndicator = 31,
  /** PID-32 Identity Reliability Code (CWE). In 2.4 to 2.9 only. */
  IdentityReliabilityCode = 32,
  /** PID-33 Last Update Date/Time (DTM). In 2.4 to 2.9 only. */
  LastUpdateDateTime = 33,
  /** PID-34 Last Update Facility (HD). In 2.4 to 2.9 only. */
  LastUpdateFacility = 34,
  /** PID-35 Taxonomic Classification Code (CWE). In 2.4 to 2.9 only. */
  SpeciesCode = 35,
  /** PID-36 Breed Code (CWE). In 2.4 to 2.9 only. */
  BreedCode = 36,
  /** PID-37 Strain (ST). In 2.4 to 2.9 only. */
  Strain = 37,
  /** PID-38 Production Class Code (CWE). In 2.4 to 2.9 only. */
  ProductionClassCode = 38,
  /** PID-39 Tribal Citizenship (CWE). In 2.5 to 2.9 only. */
  TribalCitizenship = 39,
  /** PID-40 Patient Telecommunication Information (XTN). In 2.7 to 2.9 only. */
  PatientTelecommunicationInformation = 40,
}
