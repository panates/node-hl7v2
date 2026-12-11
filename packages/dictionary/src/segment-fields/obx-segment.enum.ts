/**
 * Field positions of the OBX segment (Observation/Result), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum OBXSegment {
  /** OBX-1 Set ID - OBX (SI). */
  SetID = 1,
  /** OBX-2 Value Type (ID). */
  ValueType = 2,
  /** OBX-3 Observation Identifier (CWE). */
  ObservationIdentifier = 3,
  /** OBX-4 Observation Sub-ID (OG). */
  ObservationSubID = 4,
  /** OBX-5 Observation Value (VARIES). */
  ObservationValue = 5,
  /** OBX-6 Units (CWE). */
  Units = 6,
  /** OBX-7 Reference Range (ST). */
  ReferencesRange = 7,
  /** OBX-8 Interpretation Codes (CWE). */
  InterpretationCodes = 8,
  /** OBX-9 Probability (NM). */
  Probability = 9,
  /** OBX-10 Nature of Abnormal Test (ID). */
  NatureOfAbnormalTest = 10,
  /** OBX-11 Observation Result Status (ID). */
  ObservationResultStatus = 11,
  /** OBX-12 Effective Date of Reference Range (DTM). */
  EffectiveDateOfReferenceRange = 12,
  /** OBX-13 User Defined Access Checks (ST). In 2.2 to 2.9 only. */
  UserDefinedAccessChecks = 13,
  /** OBX-14 Date/Time of the Observation (DTM). In 2.2 to 2.9 only. */
  DateTimeOfTheObservation = 14,
  /** OBX-15 Producer's ID (CWE). In 2.2 to 2.9 only. */
  ProducerSID = 15,
  /** OBX-16 Responsible Observer (XCN). In 2.2 to 2.9 only. */
  ResponsibleObserver = 16,
  /** OBX-17 Observation Method (CWE). In 2.3 to 2.9 only. */
  ObservationMethod = 17,
  /** OBX-18 Equipment Instance Identifier (EI). In 2.4 to 2.9 only. */
  EquipmentInstanceIdentifier = 18,
  /** OBX-19 Date/Time of the Analysis (DTM). In 2.4 to 2.9 only. */
  DateTimeOfTheAnalysis = 19,
  /** OBX-20 Observation Site (CWE). In 2.5.1 to 2.9 only. */
  ObservationSite = 20,
  /** OBX-21 Observation Instance Identifier (EI). In 2.5.1 to 2.9 only. */
  ObservationInstanceIdentifier = 21,
  /** OBX-22 Mood Code (CNE). In 2.5.1 to 2.9 only. */
  MoodCode = 22,
  /** OBX-23 Performing Organization Name (XON). In 2.6 to 2.9 only. */
  PerformingOrganizationName = 23,
  /** OBX-24 Performing Organization Address (XAD). In 2.6 to 2.9 only. */
  PerformingOrganizationAddress = 24,
  /** OBX-25 Performing Organization Medical Director (XCN). In 2.6 to 2.9 only. */
  PerformingOrganizationMedicalDirector = 25,
  /** OBX-26 Patient Results Release Category (ID). In 2.7 to 2.9 only. */
  PatientResultsReleaseCategory = 26,
  /** OBX-27 Root Cause (CWE). In 2.8 to 2.9 only. */
  RootCause = 27,
  /** OBX-28 Local Process Control (CWE). In 2.8 to 2.9 only. */
  LocalProcessControl = 28,
  /** OBX-29 Observation Type (ID). In 2.8.1 to 2.9 only. */
  ObservationType = 29,
  /** OBX-30 Observation Sub-Type (ID). In 2.8.2 to 2.9 only. */
  ObservationSubType = 30,
  /** OBX-31 Action Code (ID). In 2.9 only. */
  ActionCode = 31,
  /** OBX-32 Observation Value Absent Reason (CWE). In 2.9 only. */
  ObservationValueAbsentReason = 32,
  /** OBX-33 Observation Related Specimen Identifier (EIP). In 2.9 only. */
  ObservationRelatedSpecimenIdentifier = 33,
}
