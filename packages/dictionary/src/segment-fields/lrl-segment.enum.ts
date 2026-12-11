/**
 * Field positions of the LRL segment (Location Relationship), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum LRLSegment {
  /** LRL-1 Primary Key Value - LRL (PL). */
  PrimaryKeyValueLRL = 1,
  /** LRL-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** LRL-3 Segment Unique Key (EI). */
  SegmentUniqueKey = 3,
  /** LRL-4 Location Relationship ID (CWE). */
  LocationRelationshipID = 4,
  /** LRL-5 Organizational Location Relationship Value (XON). */
  OrganizationalLocationRelationshipValue = 5,
  /** LRL-6 Patient Location Relationship Value (PL). */
  PatientLocationRelationshipValue = 6,
}
