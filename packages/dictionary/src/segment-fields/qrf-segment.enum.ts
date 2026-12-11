/**
 * Field positions of the QRF segment (Original style query filter), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum QRFSegment {
  /** QRF-1 Where Subject Filter (ST). In 2.1 to 2.6 only. */
  WhereSubjectFilter = 1,
  /** QRF-2 When Data Start Date/Time (DTM). In 2.1 to 2.6 only. */
  WhenDataStartDateTime = 2,
  /** QRF-3 When Data End Date/Time (DTM). In 2.1 to 2.6 only. */
  WhenDataEndDateTime = 3,
  /** QRF-4 What User Qualifier (ST). In 2.1 to 2.6 only. */
  WhatUserQualifier = 4,
  /** QRF-5 Other QRY Subject Filter (ST). In 2.1 to 2.6 only. */
  OtherQRYSubjectFilter = 5,
  /** QRF-6 Which Date/Time Qualifier (ID). In 2.2 to 2.6 only. */
  WhichDateTimeQualifier = 6,
  /** QRF-7 Which Date/Time Status Qualifier (ID). In 2.2 to 2.6 only. */
  WhichDateTimeStatusQualifier = 7,
  /** QRF-8 Date/Time Selection Qualifier (ID). In 2.2 to 2.6 only. */
  DateTimeSelectionQualifier = 8,
  /** QRF-9 When Quantity/Timing Qualifier (TQ). In 2.3 to 2.6 only. */
  WhenQuantityTimingQualifier = 9,
  /** QRF-10 Search Confidence Threshold (NM). In 2.4 to 2.6 only. */
  SearchConfidenceThreshold = 10,
}
