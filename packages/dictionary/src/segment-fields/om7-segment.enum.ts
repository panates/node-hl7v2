/**
 * Field positions of the OM7 segment (Additional Basic Attributes), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum OM7Segment {
  /** OM7-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OM7-2 Universal Service Identifier (CWE). */
  UniversalServiceIdentifier = 2,
  /** OM7-3 Category Identifier (CWE). */
  CategoryIdentifier = 3,
  /** OM7-4 Category Description (TX). */
  CategoryDescription = 4,
  /** OM7-5 Category Synonym (ST). */
  CategorySynonym = 5,
  /** OM7-6 Effective Test/Service Start Date/Time (DTM). */
  EffectiveTestServiceStartDateTime = 6,
  /** OM7-7 Effective Test/Service End Date/Time (DTM). */
  EffectiveTestServiceEndDateTime = 7,
  /** OM7-8 Test/Service Default Duration Quantity (NM). */
  TestServiceDefaultDurationQuantity = 8,
  /** OM7-9 Test/Service Default Duration Units (CWE). */
  TestServiceDefaultDurationUnits = 9,
  /** OM7-10 Test/Service Default Frequency (CWE). */
  TestServiceDefaultFrequency = 10,
  /** OM7-11 Consent Indicator (ID). */
  ConsentIndicator = 11,
  /** OM7-12 Consent Identifier (CWE). */
  ConsentIdentifier = 12,
  /** OM7-13 Consent Effective Start Date/Time (DTM). */
  ConsentEffectiveStartDateTime = 13,
  /** OM7-14 Consent Effective End Date/Time (DTM). */
  ConsentEffectiveEndDateTime = 14,
  /** OM7-15 Consent Interval Quantity (NM). */
  ConsentIntervalQuantity = 15,
  /** OM7-16 Consent Interval Units (CWE). */
  ConsentIntervalUnits = 16,
  /** OM7-17 Consent Waiting Period Quantity (NM). */
  ConsentWaitingPeriodQuantity = 17,
  /** OM7-18 Consent Waiting Period Units (CWE). */
  ConsentWaitingPeriodUnits = 18,
  /** OM7-19 Effective Date/Time of Change (DTM). */
  EffectiveDateTimeOfChange = 19,
  /** OM7-20 Entered By (XCN). */
  EnteredBy = 20,
  /** OM7-21 Orderable-at Location (PL). */
  OrderableAtLocation = 21,
  /** OM7-22 Formulary Status (CWE). */
  FormularyStatus = 22,
  /** OM7-23 Special Order Indicator (ID). */
  SpecialOrderIndicator = 23,
  /** OM7-24 Primary Key Value - CDM (CWE). */
  PrimaryKeyValueCDM = 24,
}
