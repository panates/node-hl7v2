/**
 * Field positions of the REL segment (Clinical Relationship Segment), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum RELSegment {
  /** REL-1 Set ID - REL (SI). */
  SetID = 1,
  /** REL-2 Relationship Type (CWE). */
  RelationshipType = 2,
  /** REL-3 This Relationship Instance Identifier (EI). */
  ThisRelationshipInstanceIdentifier = 3,
  /** REL-4 Source Information Instance Identifier (EI). */
  SourceInformationInstanceIdentifier = 4,
  /** REL-5 Target Information Instance Identifier (EI). */
  TargetInformationInstanceIdentifier = 5,
  /** REL-6 Asserting Entity Instance ID (EI). */
  AssertingEntityInstanceID = 6,
  /** REL-7 Asserting Person (XCN). */
  AssertingPerson = 7,
  /** REL-8 Asserting Organization (XON). */
  AssertingOrganization = 8,
  /** REL-9 Assertor Address (XAD). */
  AssertorAddress = 9,
  /** REL-10 Assertor Contact (XTN). */
  AssertorContact = 10,
  /** REL-11 Assertion Date Range (DR). */
  AssertionDateRange = 11,
  /** REL-12 Negation Indicator (ID). */
  NegationIndicator = 12,
  /** REL-13 Certainty of Relationship (CWE). */
  CertaintyOfRelationship = 13,
  /** REL-14 Priority No (NM). */
  PriorityNo = 14,
  /** REL-15 Priority Sequence No (rel preference for consideration) (NM). */
  PrioritySequenceNo = 15,
  /** REL-16 Separability Indicator (ID). */
  SeparabilityIndicator = 16,
  /** REL-17 Source Information Instance Object Type (ID). In 2.9 only. */
  SourceInformationInstanceObjectType = 17,
  /** REL-18 Target Information Instance Object Type (ID). In 2.9 only. */
  TargetInformationInstanceObjectType = 18,
}
