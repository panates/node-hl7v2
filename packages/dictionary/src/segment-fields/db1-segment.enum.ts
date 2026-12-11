/**
 * Field positions of the DB1 segment (Disability), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum DB1Segment {
  /** DB1-1 Set ID - DB1 (SI). */
  SetID = 1,
  /** DB1-2 Disabled Person Code (CWE). */
  DisabledPersonCode = 2,
  /** DB1-3 Disabled Person Identifier (CX). */
  DisabledPersonIdentifier = 3,
  /** DB1-4 Disability Indicator (ID). */
  DisabilityIndicator = 4,
  /** DB1-5 Disability Start Date (DT). */
  DisabilityStartDate = 5,
  /** DB1-6 Disability End Date (DT). */
  DisabilityEndDate = 6,
  /** DB1-7 Disability Return to Work Date (DT). */
  DisabilityReturnToWorkDate = 7,
  /** DB1-8 Disability Unable to Work Date (DT). */
  DisabilityUnableToWorkDate = 8,
}
