/**
 * Field positions of the ORG segment (Practitioner Organization Unit s), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum ORGSegment {
  /** ORG-1 Set ID - ORG (SI). */
  SetID = 1,
  /** ORG-2 Organization Unit Code (CWE). */
  OrganizationUnitCode = 2,
  /** ORG-3 Organization Unit Type Code (CWE). */
  OrganizationUnitTypeCode = 3,
  /** ORG-4 Primary Org Unit Indicator (ID). */
  PrimaryOrgUnitIndicator = 4,
  /** ORG-5 Practitioner Org Unit Identifier (CX). */
  PractitionerOrgUnitIdentifier = 5,
  /** ORG-6 Health Care Provider Type Code (CWE). */
  HealthCareProviderTypeCode = 6,
  /** ORG-7 Health Care Provider Classification Code (CWE). */
  HealthCareProviderClassificationCode = 7,
  /** ORG-8 Health Care Provider Area of Specialization Code (CWE). */
  HealthCareProviderAreaOfSpecializationCode = 8,
  /** ORG-9 Effective Date Range (DR). */
  EffectiveDateRange = 9,
  /** ORG-10 Employment Status Code (CWE). */
  EmploymentStatusCode = 10,
  /** ORG-11 Board Approval Indicator (ID). */
  BoardApprovalIndicator = 11,
  /** ORG-12 Primary Care Physician Indicator (ID). */
  PrimaryCarePhysicianIndicator = 12,
  /** ORG-13 Cost Center Code (CWE). In 2.7 to 2.9 only. */
  CostCenterCode = 13,
}
