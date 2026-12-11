/**
 * Field positions of the MSA segment (Message Acknowledgment), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum MSASegment {
  /** MSA-1 Acknowledgment Code (ID). */
  AcknowledgmentCode = 1,
  /** MSA-2 Message Control ID (ST). */
  MessageControlID = 2,
  /** MSA-3 Text Message (ST). In 2.1 to 2.6 only. */
  TextMessage = 3,
  /** MSA-4 Expected Sequence Number (NM). */
  ExpectedSequenceNumber = 4,
  /** MSA-5 Delayed Acknowledgment Type (NUL). In 2.1 to 2.5.1 only. */
  DelayedAcknowledgmentType = 5,
  /** MSA-6 Error Condition (CNE). In 2.2 to 2.6 only. */
  ErrorCondition = 6,
  /** MSA-7 Message Waiting Number (NM). In 2.6 to 2.9 only. */
  MessageWaitingNumber = 7,
  /** MSA-8 Message Waiting Priority (ID). In 2.6 to 2.9 only. */
  MessageWaitingPriority = 8,
}
