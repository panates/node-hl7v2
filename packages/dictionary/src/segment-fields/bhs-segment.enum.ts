/**
 * Field positions of the BHS segment (Batch Header), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum BHSSegment {
  /** BHS-1 Batch Field Separator (ST). */
  BatchFieldSeparator = 1,
  /** BHS-2 Batch Encoding Characters (ST). */
  BatchEncodingCharacters = 2,
  /** BHS-3 Batch Sending Application (HD). */
  BatchSendingApplication = 3,
  /** BHS-4 Batch Sending Facility (HD). */
  BatchSendingFacility = 4,
  /** BHS-5 Batch Receiving Application (HD). */
  BatchReceivingApplication = 5,
  /** BHS-6 Batch Receiving Facility (HD). */
  BatchReceivingFacility = 6,
  /** BHS-7 Batch Creation Date/Time (DTM). */
  BatchCreationDateTime = 7,
  /** BHS-8 Batch Security (ST). */
  BatchSecurity = 8,
  /** BHS-9 Batch Name/ID/Type (ST). */
  BatchNameIDType = 9,
  /** BHS-10 Batch Comment (ST). */
  BatchComment = 10,
  /** BHS-11 Batch Control ID (ST). */
  BatchControlID = 11,
  /** BHS-12 Reference Batch Control ID (ST). */
  ReferenceBatchControlID = 12,
  /** BHS-13 Batch Sending Network Address (HD). In 2.6 to 2.9 only. */
  BatchSendingNetworkAddress = 13,
  /** BHS-14 Batch Receiving Network Address (HD). In 2.6 to 2.9 only. */
  BatchReceivingNetworkAddress = 14,
  /** BHS-15 Security Classification Tag (CWE). In 2.9 only. */
  SecurityClassificationTag = 15,
  /** BHS-16 Security Handling Instructions (CWE). In 2.9 only. */
  SecurityHandlingInstructions = 16,
  /** BHS-17 Special Access Restriction Instructions (ST). In 2.9 only. */
  SpecialAccessRestrictionInstructions = 17,
}
