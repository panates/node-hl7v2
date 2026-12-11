/**
 * Field positions of the GOL segment (Goal Detail), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum GOLSegment {
  /** GOL-1 Action Code (ID). */
  ActionCode = 1,
  /** GOL-2 Action Date/Time (DTM). */
  ActionDateTime = 2,
  /** GOL-3 Goal ID (CWE). */
  GoalID = 3,
  /** GOL-4 Goal Instance ID (EI). */
  GoalInstanceID = 4,
  /** GOL-5 Episode of Care ID (EI). */
  EpisodeOfCareID = 5,
  /** GOL-6 Goal List Priority (NM). */
  GoalListPriority = 6,
  /** GOL-7 Goal Established Date/Time (DTM). */
  GoalEstablishedDateTime = 7,
  /** GOL-8 Expected Goal Achieve Date/Time (DTM). */
  ExpectedGoalAchieveDateTime = 8,
  /** GOL-9 Goal Classification (CWE). */
  GoalClassification = 9,
  /** GOL-10 Goal Management Discipline (CWE). */
  GoalManagementDiscipline = 10,
  /** GOL-11 Current Goal Review Status (CWE). */
  CurrentGoalReviewStatus = 11,
  /** GOL-12 Current Goal Review Date/Time (DTM). */
  CurrentGoalReviewDateTime = 12,
  /** GOL-13 Next Goal Review Date/Time (DTM). */
  NextGoalReviewDateTime = 13,
  /** GOL-14 Previous Goal Review Date/Time (DTM). */
  PreviousGoalReviewDateTime = 14,
  /** GOL-15 Goal Review Interval (TQ). In 2.3 to 2.6 only. */
  GoalReviewInterval = 15,
  /** GOL-16 Goal Evaluation (CWE). */
  GoalEvaluation = 16,
  /** GOL-17 Goal Evaluation Comment (ST). */
  GoalEvaluationComment = 17,
  /** GOL-18 Goal Life Cycle Status (CWE). */
  GoalLifeCycleStatus = 18,
  /** GOL-19 Goal Life Cycle Status Date/Time (DTM). */
  GoalLifeCycleStatusDateTime = 19,
  /** GOL-20 Goal Target Type (CWE). */
  GoalTargetType = 20,
  /** GOL-21 Goal Target Name (XPN). */
  GoalTargetName = 21,
  /** GOL-22 Mood Code (CNE). In 2.6 to 2.9 only. */
  MoodCode = 22,
}
