/**
 * Field positions of the OM3 segment (Categorical Service/Test/Observation), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum OM3Segment {
  /** OM3-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OM3-2 Preferred Coding System (CWE). */
  PreferredCodingSystem = 2,
  /** OM3-3 Valid Coded &quot;Answers&quot; (CWE). */
  ValidCodedAnswers = 3,
  /** OM3-4 Normal Text/Codes for Categorical Observations (CWE). */
  NormalTextCodesForCategoricalObservations = 4,
  /** OM3-5 Abnormal Text/Codes for Categorical Observations (CWE). */
  AbnormalTextCodesForCategoricalObservations = 5,
  /** OM3-6 Critical Text/Codes for Categorical Observations (CWE). */
  CriticalTextCodesForCategoricalObservations = 6,
  /** OM3-7 Value Type (ID). */
  ValueType = 7,
  /** OM3-8 Data Type (ID). In 2.2 only. */
  DataType = 8,
}
