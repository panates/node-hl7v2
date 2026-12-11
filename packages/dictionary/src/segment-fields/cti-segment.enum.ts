/**
 * Field positions of the CTI segment (Clinical Trial Identification), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CTISegment {
  /** CTI-1 Sponsor Study ID (EI). */
  SponsorStudyID = 1,
  /** CTI-2 Study Phase Identifier (CWE). */
  StudyPhaseIdentifier = 2,
  /** CTI-3 Study Scheduled Time Point (CWE). */
  StudyScheduledTimePoint = 3,
  /** CTI-4 Action Code (ID). In 2.9 only. */
  ActionCode = 4,
}
