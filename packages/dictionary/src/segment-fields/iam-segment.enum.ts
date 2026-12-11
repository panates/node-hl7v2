/**
 * Field positions of the IAM segment (Patient Adverse Reaction Information), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum IAMSegment {
  /** IAM-1 Set ID - IAM (SI). */
  SetID = 1,
  /** IAM-2 Allergen Type Code (CWE). */
  AllergenTypeCode = 2,
  /** IAM-3 Allergen Code/Mnemonic/Description (CWE). */
  AllergenCodeMnemonicDescription = 3,
  /** IAM-4 Allergy Severity Code (CWE). */
  AllergySeverityCode = 4,
  /** IAM-5 Allergy Reaction Code (ST). */
  AllergyReactionCode = 5,
  /** IAM-6 Allergy Action Code (CNE). */
  AllergyActionCode = 6,
  /** IAM-7 Allergy Unique Identifier (EI). */
  AllergyUniqueIdentifier = 7,
  /** IAM-8 Action Reason (ST). */
  ActionReason = 8,
  /** IAM-9 Sensitivity to Causative Agent Code (CWE). */
  SensitivityToCausativeAgentCode = 9,
  /** IAM-10 Allergen Group Code/Mnemonic/Description (CWE). */
  AllergenGroupCodeMnemonicDescription = 10,
  /** IAM-11 Onset Date (DT). */
  OnsetDate = 11,
  /** IAM-12 Onset Date Text (ST). */
  OnsetDateText = 12,
  /** IAM-13 Reported Date/Time (DTM). */
  ReportedDateTime = 13,
  /** IAM-14 Reported By (XPN). */
  ReportedBy = 14,
  /** IAM-15 Relationship to Patient Code (CWE). */
  RelationshipToPatientCode = 15,
  /** IAM-16 Alert Device Code (CWE). */
  AlertDeviceCode = 16,
  /** IAM-17 Allergy Clinical Status Code (CWE). */
  AllergyClinicalStatusCode = 17,
  /** IAM-18 Statused by Person (XCN). */
  StatusedByPerson = 18,
  /** IAM-19 Statused by Organization (XON). */
  StatusedByOrganization = 19,
  /** IAM-20 Statused at Date/Time (DTM). */
  StatusedAtDateTime = 20,
  /** IAM-21 Inactivated by Person (XCN). In 2.7 to 2.9 only. */
  InactivatedByPerson = 21,
  /** IAM-22 Inactivated Date/Time (DTM). In 2.7 to 2.9 only. */
  InactivatedDateTime = 22,
  /** IAM-23 Initially Recorded by Person (XCN). In 2.7 to 2.9 only. */
  InitiallyRecordedByPerson = 23,
  /** IAM-24 Initially Recorded Date/Time (DTM). In 2.7 to 2.9 only. */
  InitiallyRecordedDateTime = 24,
  /** IAM-25 Modified by Person (XCN). In 2.7 to 2.9 only. */
  ModifiedByPerson = 25,
  /** IAM-26 Modified Date/Time (DTM). In 2.7 to 2.9 only. */
  ModifiedDateTime = 26,
  /** IAM-27 Clinician Identified Code (CWE). In 2.7 to 2.9 only. */
  ClinicianIdentifiedCode = 27,
  /** IAM-28 Initially Recorded by Organization (XON). In 2.7 to 2.9 only. */
  InitiallyRecordedByOrganization = 28,
  /** IAM-29 Modified by Organization (XON). In 2.7 to 2.9 only. */
  ModifiedByOrganization = 29,
  /** IAM-30 Inactivated by Organization (XON). In 2.7 to 2.9 only. */
  InactivatedByOrganization = 30,
}
