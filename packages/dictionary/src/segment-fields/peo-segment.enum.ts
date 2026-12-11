/**
 * Field positions of the PEO segment (Product Experience Observation), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PEOSegment {
  /** PEO-1 Event Identifiers Used (CWE). */
  EventIdentifiersUsed = 1,
  /** PEO-2 Event Symptom/Diagnosis Code (CWE). */
  EventSymptomDiagnosisCode = 2,
  /** PEO-3 Event Onset Date/Time (DTM). */
  EventOnsetDateTime = 3,
  /** PEO-4 Event Exacerbation Date/Time (DTM). */
  EventExacerbationDateTime = 4,
  /** PEO-5 Event Improved Date/Time (DTM). */
  EventImprovedDateTime = 5,
  /** PEO-6 Event Ended Data/Time (DTM). */
  EventEndedDataTime = 6,
  /** PEO-7 Event Location Occurred Address (XAD). */
  EventLocationOccurredAddress = 7,
  /** PEO-8 Event Qualification (ID). */
  EventQualification = 8,
  /** PEO-9 Event Serious (ID). */
  EventSerious = 9,
  /** PEO-10 Event Expected (ID). */
  EventExpected = 10,
  /** PEO-11 Event Outcome (ID). */
  EventOutcome = 11,
  /** PEO-12 Patient Outcome (ID). */
  PatientOutcome = 12,
  /** PEO-13 Event Description from Others (FT). */
  EventDescriptionFromOthers = 13,
  /** PEO-14 Event Description from Original Reporter (FT). */
  EventDescriptionFromOriginalReporter = 14,
  /** PEO-15 Event Description from Patient (FT). */
  EventDescriptionFromPatient = 15,
  /** PEO-16 Event Description from Practitioner (FT). */
  EventDescriptionFromPractitioner = 16,
  /** PEO-17 Event Description from Autopsy (FT). */
  EventDescriptionFromAutopsy = 17,
  /** PEO-18 Cause Of Death (CWE). */
  CauseOfDeath = 18,
  /** PEO-19 Primary Observer Name (XPN). */
  PrimaryObserverName = 19,
  /** PEO-20 Primary Observer Address (XAD). */
  PrimaryObserverAddress = 20,
  /** PEO-21 Primary Observer Telephone (XTN). */
  PrimaryObserverTelephone = 21,
  /** PEO-22 Primary Observer's Qualification (ID). */
  PrimaryObserverSQualification = 22,
  /** PEO-23 Confirmation Provided By (ID). */
  ConfirmationProvidedBy = 23,
  /** PEO-24 Primary Observer Aware Date/Time (DTM). */
  PrimaryObserverAwareDateTime = 24,
  /** PEO-25 Primary Observer's identity May Be Divulged (ID). */
  PrimaryObserverSIdentityMayBeDivulged = 25,
}
