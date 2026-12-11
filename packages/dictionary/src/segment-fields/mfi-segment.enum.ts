/**
 * Field positions of the MFI segment (Master File Identification), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum MFISegment {
  /** MFI-1 Master File Identifier (CWE). */
  MasterFileIdentifier = 1,
  /** MFI-2 Master File Application Identifier (HD). */
  MasterFileApplicationIdentifier = 2,
  /** MFI-3 File-Level Event Code (ID). */
  FileLevelEventCode = 3,
  /** MFI-4 Entered Date/Time (DTM). */
  EnteredDateTime = 4,
  /** MFI-5 Effective Date/Time (DTM). */
  EffectiveDateTime = 5,
  /** MFI-6 Response Level Code (ID). */
  ResponseLevelCode = 6,
}
