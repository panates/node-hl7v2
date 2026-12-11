/**
 * Field positions of the PES segment (Product Experience Sender), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PESSegment {
  /** PES-1 Sender Organization Name (XON). */
  SenderOrganizationName = 1,
  /** PES-2 Sender Individual Name (XCN). */
  SenderIndividualName = 2,
  /** PES-3 Sender Address (XAD). */
  SenderAddress = 3,
  /** PES-4 Sender Telephone (XTN). */
  SenderTelephone = 4,
  /** PES-5 Sender Event Identifier (EI). */
  SenderEventIdentifier = 5,
  /** PES-6 Sender Sequence Number (NM). */
  SenderSequenceNumber = 6,
  /** PES-7 Sender Event Description (FT). */
  SenderEventDescription = 7,
  /** PES-8 Sender Comment (FT). */
  SenderComment = 8,
  /** PES-9 Sender Aware Date/Time (DTM). */
  SenderAwareDateTime = 9,
  /** PES-10 Event Report Date (DTM). */
  EventReportDate = 10,
  /** PES-11 Event Report Timing/Type (ID). */
  EventReportTimingType = 11,
  /** PES-12 Event Report Source (ID). */
  EventReportSource = 12,
  /** PES-13 Event Reported To (ID). */
  EventReportedTo = 13,
}
