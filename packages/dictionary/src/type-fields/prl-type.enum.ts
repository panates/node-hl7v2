/**
 * Component positions of the PRL data type (Parent Result Link), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum PRLType {
  /** PRL-1 Parent Observation Identifier (CWE). */
  ParentObservationIdentifier = 1,
  /** PRL-2 Parent Observation Sub-identifier (ST). */
  ParentObservationSubIdentifier = 2,
  /** PRL-3 Parent Observation Value Descriptor (TX). */
  ParentObservationValueDescriptor = 3,
}
