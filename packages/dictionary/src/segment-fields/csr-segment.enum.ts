/**
 * Field positions of the CSR segment (Clinical Study Registration), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CSRSegment {
  /** CSR-1 Sponsor Study ID (EI). */
  SponsorStudyID = 1,
  /** CSR-2 Alternate Study ID (EI). */
  AlternateStudyID = 2,
  /** CSR-3 Institution Registering the Patient (CWE). */
  InstitutionRegisteringThePatient = 3,
  /** CSR-4 Sponsor Patient ID (CX). */
  SponsorPatientID = 4,
  /** CSR-5 Alternate Patient ID - CSR (CX). */
  AlternatePatientID = 5,
  /** CSR-6 Date/Time of Patient Study Registration (DTM). */
  DateTimeOfPatientStudyRegistration = 6,
  /** CSR-7 Person Performing Study Registration (XCN). */
  PersonPerformingStudyRegistration = 7,
  /** CSR-8 Study Authorizing Provider (XCN). */
  StudyAuthorizingProvider = 8,
  /** CSR-9 Date/Time Patient Study Consent Signed (DTM). */
  DateTimePatientStudyConsentSigned = 9,
  /** CSR-10 Patient Study Eligibility Status (CWE). */
  PatientStudyEligibilityStatus = 10,
  /** CSR-11 Study Randomization Date/time (DTM). */
  StudyRandomizationDateTime = 11,
  /** CSR-12 Randomized Study Arm (CWE). */
  RandomizedStudyArm = 12,
  /** CSR-13 Stratum for Study Randomization (CWE). */
  StratumForStudyRandomization = 13,
  /** CSR-14 Patient Evaluability Status (CWE). */
  PatientEvaluabilityStatus = 14,
  /** CSR-15 Date/Time Ended Study (DTM). */
  DateTimeEndedStudy = 15,
  /** CSR-16 Reason Ended Study (CWE). */
  ReasonEndedStudy = 16,
  /** CSR-17 Action Code (ID). In 2.9 only. */
  ActionCode = 17,
}
