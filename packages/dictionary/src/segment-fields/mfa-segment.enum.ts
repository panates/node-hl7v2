/**
 * Field positions of the MFA segment (Master File Acknowledgment), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum MFASegment {
  /** MFA-1 Record-Level Event Code (ID). */
  RecordLevelEventCode = 1,
  /** MFA-2 MFN Control ID (ST). */
  MFNControlID = 2,
  /** MFA-3 Event Completion Date/Time (DTM). */
  EventCompletionDateTime = 3,
  /** MFA-4 MFN Record Level Error Return (CWE). */
  MFNRecordLevelErrorReturn = 4,
  /** MFA-5 Primary Key Value - MFA (VARIES). */
  PrimaryKeyValueMFA = 5,
  /** MFA-6 Primary Key Value Type - MFA (ID). In 2.3.1 to 2.9 only. */
  PrimaryKeyValueTypeMFA = 6,
}
