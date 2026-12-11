/**
 * Field positions of the PRB segment (Problem Details), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PRBSegment {
  /** PRB-1 Action Code (ID). */
  ActionCode = 1,
  /** PRB-2 Action Date/Time (DTM). */
  ActionDateTime = 2,
  /** PRB-3 Problem ID (CWE). */
  ProblemID = 3,
  /** PRB-4 Problem Instance ID (EI). */
  ProblemInstanceID = 4,
  /** PRB-5 Episode of Care ID (EI). */
  EpisodeOfCareID = 5,
  /** PRB-6 Problem List Priority (NM). */
  ProblemListPriority = 6,
  /** PRB-7 Problem Established Date/Time (DTM). */
  ProblemEstablishedDateTime = 7,
  /** PRB-8 Anticipated Problem Resolution Date/Time (DTM). */
  AnticipatedProblemResolutionDateTime = 8,
  /** PRB-9 Actual Problem Resolution Date/Time (DTM). */
  ActualProblemResolutionDateTime = 9,
  /** PRB-10 Problem Classification (CWE). */
  ProblemClassification = 10,
  /** PRB-11 Problem Management Discipline (CWE). */
  ProblemManagementDiscipline = 11,
  /** PRB-12 Problem Persistence (CWE). */
  ProblemPersistence = 12,
  /** PRB-13 Problem Confirmation Status (CWE). */
  ProblemConfirmationStatus = 13,
  /** PRB-14 Problem Life Cycle Status (CWE). */
  ProblemLifeCycleStatus = 14,
  /** PRB-15 Problem Life Cycle Status Date/Time (DTM). */
  ProblemLifeCycleStatusDateTime = 15,
  /** PRB-16 Problem Date of Onset (DTM). */
  ProblemDateOfOnset = 16,
  /** PRB-17 Problem Onset Text (ST). */
  ProblemOnsetText = 17,
  /** PRB-18 Problem Ranking (CWE). */
  ProblemRanking = 18,
  /** PRB-19 Certainty of Problem (CWE). */
  CertaintyOfProblem = 19,
  /** PRB-20 Probability of Problem (0-1) (NM). */
  ProbabilityOfProblem = 20,
  /** PRB-21 Individual Awareness of Problem (CWE). */
  IndividualAwarenessOfProblem = 21,
  /** PRB-22 Problem Prognosis (CWE). */
  ProblemPrognosis = 22,
  /** PRB-23 Individual Awareness of Prognosis (CWE). */
  IndividualAwarenessOfPrognosis = 23,
  /** PRB-24 Family/Significant Other Awareness of Problem/Prognosis (ST). */
  FamilySignificantOtherAwarenessOfProblemPrognosis = 24,
  /** PRB-25 Security/Sensitivity (CWE). */
  SecuritySensitivity = 25,
  /** PRB-26 Problem Severity (CWE). In 2.6 to 2.9 only. */
  ProblemSeverity = 26,
  /** PRB-27 Problem Perspective (CWE). In 2.6 to 2.9 only. */
  ProblemPerspective = 27,
  /** PRB-28 Mood Code (CNE). In 2.6 to 2.9 only. */
  MoodCode = 28,
}
