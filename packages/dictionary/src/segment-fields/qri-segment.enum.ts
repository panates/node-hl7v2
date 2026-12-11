/**
 * Field positions of the QRI segment (Query Response Instance), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum QRISegment {
  /** QRI-1 Candidate Confidence (NM). */
  CandidateConfidence = 1,
  /** QRI-2 Match Reason Code (CWE). */
  MatchReasonCode = 2,
  /** QRI-3 Algorithm Descriptor (CWE). */
  AlgorithmDescriptor = 3,
}
