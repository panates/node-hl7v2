/**
 * Field positions of the OM6 segment (Observations that are Calculated from Other Observations), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum OM6Segment {
  /** OM6-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OM6-2 Derivation Rule (TX). */
  DerivationRule = 2,
  /** OM6-3 Derivation Rule (TX). In 2.2 only. */
  DerivationRule2 = 3,
}
