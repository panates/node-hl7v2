/**
 * Field positions of the MFE segment (Master File Entry), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum MFESegment {
  /** MFE-1 Record-Level Event Code (ID). */
  RecordLevelEventCode = 1,
  /** MFE-2 MFN Control ID (ST). */
  MFNControlID = 2,
  /** MFE-3 Effective Date/Time (DTM). */
  EffectiveDateTime = 3,
  /** MFE-4 Primary Key Value - MFE (VARIES). */
  PrimaryKeyValueMFE = 4,
  /** MFE-5 Primary Key Value Type (ID). In 2.3.1 to 2.9 only. */
  PrimaryKeyValueType = 5,
  /** MFE-6 Entered Date/Time (DTM). In 2.6 to 2.9 only. */
  EnteredDateTime = 6,
  /** MFE-7 Entered By (XCN). In 2.6 to 2.9 only. */
  EnteredBy = 7,
}
