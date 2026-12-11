/**
 * Field positions of the MSH segment (Message Header), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum MSHSegment {
  /** MSH-1 Field Separator (ST). */
  FieldSeparator = 1,
  /** MSH-2 Encoding Characters (ST). */
  EncodingCharacters = 2,
  /** MSH-3 Sending Application (HD). */
  SendingApplication = 3,
  /** MSH-4 Sending Facility (HD). */
  SendingFacility = 4,
  /** MSH-5 Receiving Application (HD). */
  ReceivingApplication = 5,
  /** MSH-6 Receiving Facility (HD). */
  ReceivingFacility = 6,
  /** MSH-7 Date/Time of Message (DTM). */
  DateTimeOfMessage = 7,
  /** MSH-8 Security (ST). */
  Security = 8,
  /** MSH-9 Message Type (MSG). */
  MessageType = 9,
  /** MSH-10 Message Control ID (ST). */
  MessageControlID = 10,
  /** MSH-11 Processing ID (PT). */
  ProcessingID = 11,
  /** MSH-12 Version ID (VID). */
  VersionID = 12,
  /** MSH-13 Sequence Number (NM). */
  SequenceNumber = 13,
  /** MSH-14 Continuation Pointer (ST). */
  ContinuationPointer = 14,
  /** MSH-15 Accept Acknowledgment (ID). In 2.2 to 2.9 only. */
  AcceptAcknowledgmentType = 15,
  /** MSH-16 Application Acknowledgment Type (ID). In 2.2 to 2.9 only. */
  ApplicationAcknowledgmentType = 16,
  /** MSH-17 Country Code (ID). In 2.2 to 2.9 only. */
  CountryCode = 17,
  /** MSH-18 Character Set (ID). In 2.3 to 2.9 only. */
  CharacterSet = 18,
  /** MSH-19 Principal Language Of Message (CWE). In 2.3 to 2.9 only. */
  PrincipalLanguageOfMessage = 19,
  /** MSH-20 Alternate Character Set Handling Scheme (ID). In 2.3.1 to 2.9 only. */
  AlternateCharacterSetHandlingScheme = 20,
  /** MSH-21 Message Profile Identifier (EI). In 2.4 to 2.9 only. */
  MessageProfileIdentifier = 21,
  /** MSH-22 Sending Responsible Organization (XON). In 2.6 to 2.9 only. */
  SendingResponsibleOrganization = 22,
  /** MSH-23 Receiving Responsible Organization (XON). In 2.6 to 2.9 only. */
  ReceivingResponsibleOrganization = 23,
  /** MSH-24 Sending Network Address (HD). In 2.6 to 2.9 only. */
  SendingNetworkAddress = 24,
  /** MSH-25 Receiving Network Address (HD). In 2.6 to 2.9 only. */
  ReceivingNetworkAddress = 25,
  /** MSH-26 Security Classification Tag (CWE). In 2.9 only. */
  SecurityClassificationTag = 26,
  /** MSH-27 Security Handling Instructions (CWE). In 2.9 only. */
  SecurityHandlingInstructions = 27,
  /** MSH-28 Special Access Restriction Instructions (ST). In 2.9 only. */
  SpecialAccessRestrictionInstructions = 28,
}
