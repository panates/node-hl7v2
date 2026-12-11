/**
 * Field positions of the URD segment (Results/update Definition), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum URDSegment {
  /** URD-1 R/U Date/Time (DTM). In 2.1 to 2.6 only. */
  RUDateTime = 1,
  /** URD-2 Report Priority (ID). In 2.1 to 2.6 only. */
  ReportPriority = 2,
  /** URD-3 R/U Who Subject Definition (XCN). In 2.1 to 2.6 only. */
  RUWhoSubjectDefinition = 3,
  /** URD-4 R/U What Subject Definition (CWE). In 2.1 to 2.6 only. */
  RUWhatSubjectDefinition = 4,
  /** URD-5 R/U What Department Code (CWE). In 2.1 to 2.6 only. */
  RUWhatDepartmentCode = 5,
  /** URD-6 R/U Display/Print Locations (ST). In 2.1 to 2.6 only. */
  RUDisplayPrintLocations = 6,
  /** URD-7 R/U Results Level (ID). In 2.1 to 2.6 only. */
  RUResultsLevel = 7,
}
