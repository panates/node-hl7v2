/**
 * Field positions of the OM1 segment (General Segment), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum OM1Segment {
  /** OM1-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OM1-2 Producer's Service/Test/Observation ID (CWE). */
  ProducerSServiceTestObservationID = 2,
  /** OM1-3 Permitted Data Types (ID). */
  PermittedDataTypes = 3,
  /** OM1-4 Specimen Required (ID). */
  SpecimenRequired = 4,
  /** OM1-5 Producer ID (CWE). */
  ProducerID = 5,
  /** OM1-6 Observation Description (TX). */
  ObservationDescription = 6,
  /** OM1-7 Other Service/Test/Observation IDs for the Observation (CWE). */
  OtherServiceTestObservationIDsForTheObservation = 7,
  /** OM1-8 Other Names (ST). */
  OtherNames = 8,
  /** OM1-9 Preferred Report Name for the Observation (ST). */
  PreferredReportNameForTheObservation = 9,
  /** OM1-10 Preferred Short Name or Mnemonic for the Observation (ST). */
  PreferredShortNameOrMnemonicForTheObservation = 10,
  /** OM1-11 Preferred Long Name for the Observation (ST). */
  PreferredLongNameForTheObservation = 11,
  /** OM1-12 Orderability (ID). */
  Orderability = 12,
  /** OM1-13 Identity of Instrument Used to Perform this Study (CWE). */
  IdentityOfInstrumentUsedToPerformThisStudy = 13,
  /** OM1-14 Coded Representation of Method (CWE). */
  CodedRepresentationOfMethod = 14,
  /** OM1-15 Portable Device Indicator (ID). */
  PortableDeviceIndicator = 15,
  /** OM1-16 Observation Producing Department/Section (CWE). */
  ObservationProducingDepartmentSection = 16,
  /** OM1-17 Telephone Number of Section (XTN). */
  TelephoneNumberOfSection = 17,
  /** OM1-18 Nature of Service/Test/Observation (CWE). */
  NatureOfServiceTestObservation = 18,
  /** OM1-19 Report Subheader (CWE). */
  ReportSubheader = 19,
  /** OM1-20 Report Display Order (ST). */
  ReportDisplayOrder = 20,
  /** OM1-21 Date/Time Stamp for Any Change in Definition for the Observation (DTM). */
  DateTimeStampForAnyChangeInDefinitionForTheObservation = 21,
  /** OM1-22 Effective Date/Time of Change (DTM). */
  EffectiveDateTimeOfChange = 22,
  /** OM1-23 Typical Turn-Around Time (NM). */
  TypicalTurnAroundTime = 23,
  /** OM1-24 Processing Time (NM). */
  ProcessingTime = 24,
  /** OM1-25 Processing Priority (ID). */
  ProcessingPriority = 25,
  /** OM1-26 Reporting Priority (ID). */
  ReportingPriority = 26,
  /** OM1-27 Outside Site(s) Where Observation May Be Performed (CWE). */
  OutsideSiteSWhereObservationMayBePerformed = 27,
  /** OM1-28 Address of Outside Site(s) (XAD). */
  AddressOfOutsideSite = 28,
  /** OM1-29 Phone Number of Outside Site (XTN). */
  PhoneNumberOfOutsideSite = 29,
  /** OM1-30 Confidentiality Code (CWE). */
  ConfidentialityCode = 30,
  /** OM1-31 Observations Required to Interpret this Observation (CWE). */
  ObservationsRequiredToInterpretThisObservation = 31,
  /** OM1-32 Interpretation of Observations (TX). */
  InterpretationOfObservations = 32,
  /** OM1-33 Contraindications to Observations (CWE). */
  ContraindicationsToObservations = 33,
  /** OM1-34 Reflex Tests/Observations (CWE). */
  ReflexTestsObservations = 34,
  /** OM1-35 Rules that Trigger Reflex Testing (TX). */
  RulesThatTriggerReflexTesting = 35,
  /** OM1-36 Fixed Canned Message (CWE). */
  FixedCannedMessage = 36,
  /** OM1-37 Patient Preparation (TX). */
  PatientPreparation = 37,
  /** OM1-38 Procedure Medication (CWE). */
  ProcedureMedication = 38,
  /** OM1-39 Factors that may Affect the Observation (TX). */
  FactorsThatMayAffectTheObservation = 39,
  /** OM1-40 Service/Test/Observation Performance Schedule (ST). */
  ServiceTestObservationPerformanceSchedule = 40,
  /** OM1-41 Description of Test Methods (TX). */
  DescriptionOfTestMethods = 41,
  /** OM1-42 Kind of Quantity Observed (CWE). */
  KindOfQuantityObserved = 42,
  /** OM1-43 Point Versus Interval (CWE). In 2.3 to 2.9 only. */
  PointVersusInterval = 43,
  /** OM1-44 Challenge Information (TX). In 2.3 to 2.9 only. */
  ChallengeInformation = 44,
  /** OM1-45 Relationship Modifier (CWE). In 2.3 to 2.9 only. */
  RelationshipModifier = 45,
  /** OM1-46 Target Anatomic Site Of Test (CWE). In 2.3 to 2.9 only. */
  TargetAnatomicSiteOfTest = 46,
  /** OM1-47 Modality of Imaging Measurement (CWE). In 2.3 to 2.9 only. */
  ModalityOfImagingMeasurement = 47,
  /** OM1-48 Exclusive Test (ID). In 2.8 to 2.9 only. */
  ExclusiveTest = 48,
  /** OM1-49 Diagnostic Serv Sect ID (ID). In 2.8 to 2.9 only. */
  DiagnosticServSectID = 49,
  /** OM1-50 Taxonomic Classification Code (CWE). In 2.8 to 2.9 only. */
  TaxonomicClassificationCode = 50,
  /** OM1-51 Other Names (ST). In 2.8 to 2.9 only. */
  OtherNames51 = 51,
  /** OM1-52 Replacement Producer's Service/Test/Observation ID (CWE). In 2.8.1 to 2.9 only. */
  ReplacementProducerSServiceTestObservationID = 52,
  /** OM1-53 Prior Resuts Instructions (TX). In 2.8.1 to 2.9 only. */
  PriorResutsInstructions = 53,
  /** OM1-54 Special Instructions (TX). In 2.8.1 to 2.9 only. */
  SpecialInstructions = 54,
  /** OM1-55 Test Category (CWE). In 2.8.1 to 2.9 only. */
  TestCategory = 55,
  /** OM1-56 Observation/Identifier associated with Producer’s Service/Test/Observation ID (CWE). In 2.8.2 to 2.9 only. */
  ObservationIdentifierAssociatedWithProducerSServiceTestObservationID = 56,
  /** OM1-57 Typical Turn-Around Time (CQ). In 2.8.2 to 2.9 only. */
  TypicalTurnAroundTime57 = 57,
  /** OM1-58 Gender Restriction (CWE). In 2.8.2 to 2.9 only. */
  GenderRestriction = 58,
  /** OM1-59 Age Restriction (NR). In 2.8.2 to 2.9 only. */
  AgeRestriction = 59,
}
