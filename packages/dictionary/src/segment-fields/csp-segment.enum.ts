/**
 * Field positions of the CSP segment (Clinical Study Phase), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CSPSegment {
  /** CSP-1 Study Phase Identifier (CWE). */
  StudyPhaseIdentifier = 1,
  /** CSP-2 Date/time Study Phase Began (DTM). */
  DateTimeStudyPhaseBegan = 2,
  /** CSP-3 Date/time Study Phase Ended (DTM). */
  DateTimeStudyPhaseEnded = 3,
  /** CSP-4 Study Phase Evaluability (CWE). */
  StudyPhaseEvaluability = 4,
}
