/**
 * Field positions of the ARV segment (Access Restriction), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum ARVSegment {
  /** ARV-1 Set ID (SI). */
  SetID = 1,
  /** ARV-2 Access Restriction Action Code (CNE). */
  AccessRestrictionActionCode = 2,
  /** ARV-3 Access Restriction Value (CWE). */
  AccessRestrictionValue = 3,
  /** ARV-4 Access Restriction Reason (CWE). */
  AccessRestrictionReason = 4,
  /** ARV-5 Special Access Restriction Instructions (ST). */
  SpecialAccessRestrictionInstructions = 5,
  /** ARV-6 Access Restriction Date Range (DR). */
  AccessRestrictionDateRange = 6,
  /** ARV-7 Security Classification Tag (CWE). In 2.9 only. */
  SecurityClassificationTag = 7,
  /** ARV-8 Security Handling Instructions (CWE). In 2.9 only. */
  SecurityHandlingInstructions = 8,
  /** ARV-9 Access Restriction Message Location (ERL). In 2.9 only. */
  AccessRestrictionMessageLocation = 9,
  /** ARV-10 Access Restriction Instance Identifier (EI). In 2.9 only. */
  AccessRestrictionInstanceIdentifier = 10,
}
