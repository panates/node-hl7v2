/**
 * Field positions of the OH2 segment, every version together.
 * Defined in 2.9.
 */
export enum OH2Segment {
  /** OH2-1 Set ID (SI). */
  SetID = 1,
  /** OH2-2 Action Code (ID). */
  ActionCode = 2,
  /** OH2-3 Entered Date (DT). */
  EnteredDate = 3,
  /** OH2-4 Occupation (CWE). */
  Occupation = 4,
  /** OH2-5 Industry (CWE). */
  Industry = 5,
  /** OH2-6 Work Classification (CWE). */
  WorkClassification = 6,
  /** OH2-7 Job Start Date (DT). */
  JobStartDate = 7,
  /** OH2-8 Job End Date (DT). */
  JobEndDate = 8,
  /** OH2-9 Work Schedule (CWE). */
  WorkSchedule = 9,
  /** OH2-10 Average Hours worked per Day (NM). */
  AverageHoursWorkedPerDay = 10,
  /** OH2-11 Average Days Worked per Week (NM). */
  AverageDaysWorkedPerWeek = 11,
  /** OH2-12 Employer Organization (XON). */
  EmployerOrganization = 12,
  /** OH2-13 Employer Address (XAD). */
  EmployerAddress = 13,
  /** OH2-14 Supervisory Level (CWE). */
  SupervisoryLevel = 14,
  /** OH2-15 Job Duties (ST). */
  JobDuties = 15,
  /** OH2-16 Occupational Hazards (FT). */
  OccupationalHazards = 16,
  /** OH2-17 Job Unique Identifier (EI). */
  JobUniqueIdentifier = 17,
  /** OH2-18 Current Job Indicator (CWE). */
  CurrentJobIndicator = 18,
}
