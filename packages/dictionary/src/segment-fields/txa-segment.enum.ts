/**
 * Field positions of the TXA segment (Transcription Document Header), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum TXASegment {
  /** TXA-1 Set ID- TXA (SI). */
  SetID = 1,
  /** TXA-2 Document Type (CWE). */
  DocumentType = 2,
  /** TXA-3 Document Content Presentation (ID). */
  DocumentContentPresentation = 3,
  /** TXA-4 Activity Date/Time (DTM). */
  ActivityDateTime = 4,
  /** TXA-5 Primary Activity Provider Code/Name (XCN). */
  PrimaryActivityProviderCodeName = 5,
  /** TXA-6 Origination Date/Time (DTM). */
  OriginationDateTime = 6,
  /** TXA-7 Transcription Date/Time (DTM). */
  TranscriptionDateTime = 7,
  /** TXA-8 Edit Date/Time (DTM). */
  EditDateTime = 8,
  /** TXA-9 Originator Code/Name (XCN). */
  OriginatorCodeName = 9,
  /** TXA-10 Assigned Document Authenticator (XCN). */
  AssignedDocumentAuthenticator = 10,
  /** TXA-11 Transcriptionist Code/Name (XCN). */
  TranscriptionistCodeName = 11,
  /** TXA-12 Unique Document Number (EI). */
  UniqueDocumentNumber = 12,
  /** TXA-13 Parent Document Number (EI). */
  ParentDocumentNumber = 13,
  /** TXA-14 Placer Order Number (EI). */
  PlacerOrderNumber = 14,
  /** TXA-15 Filler Order Number (EI). */
  FillerOrderNumber = 15,
  /** TXA-16 Unique Document File Name (ST). */
  UniqueDocumentFileName = 16,
  /** TXA-17 Document Completion Status (ID). */
  DocumentCompletionStatus = 17,
  /** TXA-18 Document Confidentiality Status (ID). */
  DocumentConfidentialityStatus = 18,
  /** TXA-19 Document Availability Status (ID). */
  DocumentAvailabilityStatus = 19,
  /** TXA-20 Document Storage Status (ID). */
  DocumentStorageStatus = 20,
  /** TXA-21 Document Change Reason (ST). */
  DocumentChangeReason = 21,
  /** TXA-22 Authentication Person, Time Stamp (set) (PPN). */
  AuthenticationPersonTimeStamp = 22,
  /** TXA-23 Distributed Copies (Code and Name of Recipient(s) ) (XCN). */
  DistributedCopies = 23,
  /** TXA-24 Folder Assignment (CWE). In 2.7 to 2.9 only. */
  FolderAssignment = 24,
  /** TXA-25 Document Title (ST). In 2.7 to 2.9 only. */
  DocumentTitle = 25,
  /** TXA-26 Agreed Due Date/Time (DTM). In 2.7 to 2.9 only. */
  AgreedDueDateTime = 26,
  /** TXA-27 Creating Facility (HD). In 2.9 only. */
  CreatingFacility = 27,
  /** TXA-28 Creating Specialty (CWE). In 2.9 only. */
  CreatingSpecialty = 28,
}
