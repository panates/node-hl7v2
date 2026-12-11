/**
 * Field positions of the TQ2 segment (Timing/Quantity Relationship), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum TQ2Segment {
  /** TQ2-1 Set ID - TQ2 (SI). */
  SetID = 1,
  /** TQ2-2 Sequence/Results Flag (ID). */
  SequenceResultsFlag = 2,
  /** TQ2-3 Related Placer Number (EI). */
  RelatedPlacerNumber = 3,
  /** TQ2-4 Related Filler Number (EI). */
  RelatedFillerNumber = 4,
  /** TQ2-5 Related Placer Group Number (EI). */
  RelatedPlacerGroupNumber = 5,
  /** TQ2-6 Sequence Condition Code (ID). */
  SequenceConditionCode = 6,
  /** TQ2-7 Cyclic Entry/Exit Indicator (ID). */
  CyclicEntryExitIndicator = 7,
  /** TQ2-8 Sequence Condition Time Interval (CQ). */
  SequenceConditionTimeInterval = 8,
  /** TQ2-9 Cyclic Group Maximum Number of Repeats (NM). */
  CyclicGroupMaximumNumberOfRepeats = 9,
  /** TQ2-10 Special Service Request Relationship (ID). */
  SpecialServiceRequestRelationship = 10,
}
