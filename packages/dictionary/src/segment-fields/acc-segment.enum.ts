/**
 * Field positions of the ACC segment (Accident), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum ACCSegment {
  /** ACC-1 Accident Date/Time (DTM). */
  AccidentDateTime = 1,
  /** ACC-2 Accident Code (CWE). */
  AccidentCode = 2,
  /** ACC-3 Accident Location (ST). */
  AccidentLocation = 3,
  /** ACC-4 Auto Accident State (CWE). In 2.3 to 2.9 only. */
  AutoAccidentState = 4,
  /** ACC-5 Accident Job Related Indicator (ID). In 2.3 to 2.9 only. */
  AccidentJobRelatedIndicator = 5,
  /** ACC-6 Accident Death Indicator (ID). In 2.3 to 2.9 only. */
  AccidentDeathIndicator = 6,
  /** ACC-7 Entered By (XCN). In 2.4 to 2.9 only. */
  EnteredBy = 7,
  /** ACC-8 Accident Description (ST). In 2.4 to 2.9 only. */
  AccidentDescription = 8,
  /** ACC-9 Brought In By (ST). In 2.4 to 2.9 only. */
  BroughtInBy = 9,
  /** ACC-10 Police Notified Indicator (ID). In 2.4 to 2.9 only. */
  PoliceNotifiedIndicator = 10,
  /** ACC-11 Accident Address (XAD). In 2.5 to 2.9 only. */
  AccidentAddress = 11,
  /** ACC-12 Degree of patient liability (NM). In 2.7 to 2.9 only. */
  DegreeOfPatientLiability = 12,
  /** ACC-13 Accident Identifier (EI). In 2.8 to 2.9 only. */
  AccidentIdentifier = 13,
}
