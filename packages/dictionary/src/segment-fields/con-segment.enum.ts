/**
 * Field positions of the CON segment (Consent Segment), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum CONSegment {
  /** CON-1 Set ID - CON (SI). */
  SetID = 1,
  /** CON-2 Consent Type (CWE). */
  ConsentType = 2,
  /** CON-3 Consent Form ID and Version (ST). */
  ConsentFormIDAndVersion = 3,
  /** CON-4 Consent Form Number (EI). */
  ConsentFormNumber = 4,
  /** CON-5 Consent Text (FT). */
  ConsentText = 5,
  /** CON-6 Subject-specific Consent Text (FT). */
  SubjectSpecificConsentText = 6,
  /** CON-7 Consent Background Information (FT). */
  ConsentBackgroundInformation = 7,
  /** CON-8 Subject-specific Consent Background Text (FT). */
  SubjectSpecificConsentBackgroundText = 8,
  /** CON-9 Consenter-imposed limitations (FT). */
  ConsenterImposedLimitations = 9,
  /** CON-10 Consent Mode (CNE). */
  ConsentMode = 10,
  /** CON-11 Consent Status (CNE). */
  ConsentStatus = 11,
  /** CON-12 Consent Discussion Date/Time (DTM). */
  ConsentDiscussionDateTime = 12,
  /** CON-13 Consent Decision Date/Time (DTM). */
  ConsentDecisionDateTime = 13,
  /** CON-14 Consent Effective Date/Time (DTM). */
  ConsentEffectiveDateTime = 14,
  /** CON-15 Consent End Date/Time (DTM). */
  ConsentEndDateTime = 15,
  /** CON-16 Subject Competence Indicator (ID). */
  SubjectCompetenceIndicator = 16,
  /** CON-17 Translator Assistance Indicator (ID). */
  TranslatorAssistanceIndicator = 17,
  /** CON-18 Language Translated To (CWE). */
  LanguageTranslatedTo = 18,
  /** CON-19 Informational Material Supplied Indicator (ID). */
  InformationalMaterialSuppliedIndicator = 19,
  /** CON-20 Consent Bypass Reason (CWE). */
  ConsentBypassReason = 20,
  /** CON-21 Consent Disclosure Level (ID). */
  ConsentDisclosureLevel = 21,
  /** CON-22 Consent Non-disclosure Reason (CWE). */
  ConsentNonDisclosureReason = 22,
  /** CON-23 Non-subject Consenter Reason (CWE). */
  NonSubjectConsenterReason = 23,
  /** CON-24 Consenter ID (XPN). */
  ConsenterID = 24,
  /** CON-25 Relationship to Subject (CWE). */
  RelationshipToSubject = 25,
}
