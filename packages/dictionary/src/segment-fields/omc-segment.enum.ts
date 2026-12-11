/**
 * Field positions of the OMC segment, every version together.
 * Defined in 2.8.2 to 2.9.
 */
export enum OMCSegment {
  /** OMC-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OMC-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** OMC-3 Segment Unique Key (EI). */
  SegmentUniqueKey = 3,
  /** OMC-4 Clinical Information Request (CWE). */
  ClinicalInformationRequest = 4,
  /** OMC-5 Collection Event/Process Step (CWE). */
  CollectionEventProcessStep = 5,
  /** OMC-6 Communication Location (CWE). */
  CommunicationLocation = 6,
  /** OMC-7 Answer Required (ID). */
  AnswerRequired = 7,
  /** OMC-8 Hint/Help Text (ST). */
  HintHelpText = 8,
  /** OMC-9 Type of Answer (ID). */
  TypeOfAnswer = 9,
  /** OMC-10 Multiple Answers Allowed (ID). */
  MultipleAnswersAllowed = 10,
  /** OMC-11 Answer Choices (CWE). */
  AnswerChoices = 11,
  /** OMC-12 Character Limit (NM). */
  CharacterLimit = 12,
  /** OMC-13 Number of Decimals (NM). */
  NumberOfDecimals = 13,
}
