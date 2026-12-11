/**
 * Field positions of the PTH segment (Pathway), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PTHSegment {
  /** PTH-1 Action Code (ID). */
  ActionCode = 1,
  /** PTH-2 Pathway ID (CWE). */
  PathwayID = 2,
  /** PTH-3 Pathway Instance ID (EI). */
  PathwayInstanceID = 3,
  /** PTH-4 Pathway Established Date/Time (DTM). */
  PathwayEstablishedDateTime = 4,
  /** PTH-5 Pathway Life Cycle Status (CWE). */
  PathwayLifeCycleStatus = 5,
  /** PTH-6 Change Pathway Life Cycle Status Date/Time (DTM). */
  ChangePathwayLifeCycleStatusDateTime = 6,
  /** PTH-7 Mood Code (CNE). In 2.6 to 2.9 only. */
  MoodCode = 7,
}
