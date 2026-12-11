/**
 * Field positions of the AFF segment (Professional Affiliation), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum AFFSegment {
  /** AFF-1 Set ID - AFF (SI). */
  SetID = 1,
  /** AFF-2 Professional Organization (XON). */
  ProfessionalOrganization = 2,
  /** AFF-3 Professional Organization Address (XAD). */
  ProfessionalOrganizationAddress = 3,
  /** AFF-4 Professional Organization Affiliation Date Range (DR). */
  ProfessionalOrganizationAffiliationDateRange = 4,
  /** AFF-5 Professional Affiliation Additional Information (ST). */
  ProfessionalAffiliationAdditionalInformation = 5,
}
