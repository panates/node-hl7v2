/**
 * Field positions of the VAR segment (Variance), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum VARSegment {
  /** VAR-1 Variance Instance ID (EI). */
  VarianceInstanceID = 1,
  /** VAR-2 Documented Date/Time (DTM). */
  DocumentedDateTime = 2,
  /** VAR-3 Stated Variance Date/Time (DTM). */
  StatedVarianceDateTime = 3,
  /** VAR-4 Variance Originator (XCN). */
  VarianceOriginator = 4,
  /** VAR-5 Variance Classification (CWE). */
  VarianceClassification = 5,
  /** VAR-6 Variance Description (ST). */
  VarianceDescription = 6,
}
