/**
 * Field positions of the FHS segment (File Header), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum FHSSegment {
  /** FHS-1 File Field Separator (ST). */
  FileFieldSeparator = 1,
  /** FHS-2 File Encoding Characters (ST). */
  FileEncodingCharacters = 2,
  /** FHS-3 File Sending Application (HD). */
  FileSendingApplication = 3,
  /** FHS-4 File Sending Facility (HD). */
  FileSendingFacility = 4,
  /** FHS-5 File Receiving Application (HD). */
  FileReceivingApplication = 5,
  /** FHS-6 File Receiving Facility (HD). */
  FileReceivingFacility = 6,
  /** FHS-7 File Creation Date/Time (DTM). */
  FileCreationDateTime = 7,
  /** FHS-8 File Security (ST). */
  FileSecurity = 8,
  /** FHS-9 File Name/ID (ST). */
  FileNameID = 9,
  /** FHS-10 File Header Comment (ST). */
  FileHeaderComment = 10,
  /** FHS-11 File Control ID (ST). */
  FileControlID = 11,
  /** FHS-12 Reference File Control ID (ST). */
  ReferenceFileControlID = 12,
  /** FHS-13 File Sending Network Address (HD). In 2.6 to 2.9 only. */
  FileSendingNetworkAddress = 13,
  /** FHS-14 File Receiving Network Address (HD). In 2.6 to 2.9 only. */
  FileReceivingNetworkAddress = 14,
  /** FHS-15 Security Classification Tag (CWE). In 2.9 only. */
  SecurityClassificationTag = 15,
  /** FHS-16 Security Handling Instructions (CWE). In 2.9 only. */
  SecurityHandlingInstructions = 16,
  /** FHS-17 Special Access Restriction Instructions (ST). In 2.9 only. */
  SpecialAccessRestrictionInstructions = 17,
}
