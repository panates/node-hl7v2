/**
 * Field positions of the OM5 segment (Observation Batteries (Sets)), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum OM5Segment {
  /** OM5-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OM5-2 Test/Observations Included Within an Ordered Test Battery (CWE). */
  TestObservationsIncludedWithinAnOrderedTestBattery = 2,
  /** OM5-3 Observation ID Suffixes (ST). */
  ObservationIDSuffixes = 3,
  /** OM5-4 Observation ID Suffixes (ST). In 2.2 only. */
  ObservationIDSuffixes2 = 4,
}
