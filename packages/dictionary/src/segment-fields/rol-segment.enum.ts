/**
 * Field positions of the ROL segment (Role), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum ROLSegment {
  /** ROL-1 Role Instance ID (EI). In 2.3 to 2.8.2 only. */
  RoleInstanceID = 1,
  /** ROL-2 Action Code (ID). In 2.3 to 2.8.2 only. */
  ActionCode = 2,
  /** ROL-3 Role-ROL (CWE). In 2.3 to 2.8.2 only. */
  RoleROL = 3,
  /** ROL-4 Role Person (XCN). In 2.3 to 2.8.2 only. */
  RolePerson = 4,
  /** ROL-5 Role Begin Date/Time (DTM). In 2.3 to 2.8.2 only. */
  RoleBeginDateTime = 5,
  /** ROL-6 Role End Date/Time (DTM). In 2.3 to 2.8.2 only. */
  RoleEndDateTime = 6,
  /** ROL-7 Role Duration (CWE). In 2.3 to 2.8.2 only. */
  RoleDuration = 7,
  /** ROL-8 Role Action Reason (CWE). In 2.3 to 2.8.2 only. */
  RoleActionReason = 8,
  /** ROL-9 Provider Type (CWE). In 2.4 to 2.8.2 only. */
  ProviderType = 9,
  /** ROL-10 Organization Unit Type (CWE). In 2.4 to 2.8.2 only. */
  OrganizationUnitType = 10,
  /** ROL-11 Office/Home Address/Birthplace (XAD). In 2.4 to 2.8.2 only. */
  OfficeHomeAddressBirthplace = 11,
  /** ROL-12 Phone (XTN). In 2.4 to 2.8.2 only. */
  Phone = 12,
  /** ROL-13 Person's Location (PL). In 2.6 to 2.8.2 only. */
  PersonSLocation = 13,
  /** ROL-14 Organization (XON). In 2.7 to 2.8.2 only. */
  Organization = 14,
}
