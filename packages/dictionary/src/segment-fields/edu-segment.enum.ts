/**
 * Field positions of the EDU segment (Educational Detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum EDUSegment {
  /** EDU-1 Set ID - EDU (SI). */
  SetID = 1,
  /** EDU-2 Academic Degree (CWE). */
  AcademicDegree = 2,
  /** EDU-3 Academic Degree Program Date Range (DR). */
  AcademicDegreeProgramDateRange = 3,
  /** EDU-4 Academic Degree Program Participation Date Range (DR). */
  AcademicDegreeProgramParticipationDateRange = 4,
  /** EDU-5 Academic Degree Granted Date (DT). */
  AcademicDegreeGrantedDate = 5,
  /** EDU-6 School (XON). */
  School = 6,
  /** EDU-7 School Type Code (CWE). */
  SchoolTypeCode = 7,
  /** EDU-8 School Address (XAD). */
  SchoolAddress = 8,
  /** EDU-9 Major Field of Study (CWE). In 2.5 to 2.9 only. */
  MajorFieldOfStudy = 9,
}
