/**
 * Field positions of the PRD segment (Provider Data), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PRDSegment {
  /** PRD-1 Provider Role (CWE). */
  ProviderRole = 1,
  /** PRD-2 Provider Name (XPN). */
  ProviderName = 2,
  /** PRD-3 Provider Address (XAD). */
  ProviderAddress = 3,
  /** PRD-4 Provider Location (PL). */
  ProviderLocation = 4,
  /** PRD-5 Provider Communication Information (XTN). */
  ProviderCommunicationInformation = 5,
  /** PRD-6 Preferred Method of Contact (CWE). */
  PreferredMethodOfContact = 6,
  /** PRD-7 Provider Identifiers (PLN). */
  ProviderIdentifiers = 7,
  /** PRD-8 Effective Start Date of Provider Role (DTM). */
  EffectiveStartDateOfProviderRole = 8,
  /** PRD-9 Effective End Date of Provider Role (DTM). */
  EffectiveEndDateOfProviderRole = 9,
  /** PRD-10 Provider Organization Name and Identifier (XON). In 2.6 to 2.9 only. */
  ProviderOrganizationNameAndIdentifier = 10,
  /** PRD-11 Provider Organization Address (XAD). In 2.6 to 2.9 only. */
  ProviderOrganizationAddress = 11,
  /** PRD-12 Provider Organization Location Information (PL). In 2.6 to 2.9 only. */
  ProviderOrganizationLocationInformation = 12,
  /** PRD-13 Provider Organization Communication Information (XTN). In 2.6 to 2.9 only. */
  ProviderOrganizationCommunicationInformation = 13,
  /** PRD-14 Provider Organization Method of Contact (CWE). In 2.6 to 2.9 only. */
  ProviderOrganizationMethodOfContact = 14,
}
