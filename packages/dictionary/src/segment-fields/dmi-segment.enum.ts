/**
 * Field positions of the DMI segment (DRG Master File Information), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum DMISegment {
  /** DMI-1 Diagnostic Related Group (CNE). */
  DiagnosticRelatedGroup = 1,
  /** DMI-2 Major Diagnostic Category (CNE). */
  MajorDiagnosticCategory = 2,
  /** DMI-3 Lower and Upper Trim Points (NR). */
  LowerAndUpperTrimPoints = 3,
  /** DMI-4 Average Length of Stay (NM). */
  AverageLengthOfStay = 4,
  /** DMI-5 Relative Weight (NM). */
  RelativeWeight = 5,
}
