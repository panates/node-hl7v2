/**
 * Field positions of the URS segment (Unsolicited Selection), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum URSSegment {
  /** URS-1 R/U Where Subject Definition (ST). In 2.1 to 2.6 only. */
  RUWhereSubjectDefinition = 1,
  /** URS-2 R/U When Data Start Date/Time (DTM). In 2.1 to 2.6 only. */
  RUWhenDataStartDateTime = 2,
  /** URS-3 R/U When Data End Date/Time (DTM). In 2.1 to 2.6 only. */
  RUWhenDataEndDateTime = 3,
  /** URS-4 R/U What User Qualifier (ST). In 2.1 to 2.6 only. */
  RUWhatUserQualifier = 4,
  /** URS-5 R/U Other Results Subject Definition (ST). In 2.1 to 2.6 only. */
  RUOtherResultsSubjectDefinition = 5,
  /** URS-6 R/U Which Date/Time Qualifier (ID). In 2.2 to 2.6 only. */
  RUWhichDateTimeQualifier = 6,
  /** URS-7 R/U Which Date/Time Status Qualifier (ID). In 2.2 to 2.6 only. */
  RUWhichDateTimeStatusQualifier = 7,
  /** URS-8 R/U Date/Time Selection Qualifier (ID). In 2.2 to 2.6 only. */
  RUDateTimeSelectionQualifier = 8,
  /** URS-9 R/U Quantity/Timing Qualifier (TQ). In 2.3 to 2.6 only. */
  RUQuantityTimingQualifier = 9,
}
