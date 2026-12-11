/**
 * Field positions of the OM4 segment (Observations that Require Specimens), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum OM4Segment {
  /** OM4-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OM4-2 Derived Specimen (ID). */
  DerivedSpecimen = 2,
  /** OM4-3 Container Description (TX). */
  ContainerDescription = 3,
  /** OM4-4 Container Volume (NM). */
  ContainerVolume = 4,
  /** OM4-5 Container Units (CWE). */
  ContainerUnits = 5,
  /** OM4-6 Specimen (CWE). */
  Specimen = 6,
  /** OM4-7 Additive (CWE). */
  Additive = 7,
  /** OM4-8 Preparation (TX). */
  Preparation = 8,
  /** OM4-9 Special Handling Requirements (TX). */
  SpecialHandlingRequirements = 9,
  /** OM4-10 Normal Collection Volume (CQ). */
  NormalCollectionVolume = 10,
  /** OM4-11 Minimum Collection Volume (CQ). */
  MinimumCollectionVolume = 11,
  /** OM4-12 Specimen Requirements (TX). */
  SpecimenRequirements = 12,
  /** OM4-13 Specimen Priorities (ID). */
  SpecimenPriorities = 13,
  /** OM4-14 Specimen Retention Time (CQ). */
  SpecimenRetentionTime = 14,
  /** OM4-15 Specimen Handling Code (CWE). In 2.2, 2.8 to 2.9 only. */
  SpecimenRetentionTime2 = 15,
  /** OM4-16 Specimen Preference (ID). In 2.8 to 2.9 only. */
  SpecimenPreference = 16,
  /** OM4-17 Preferred Specimen/Attribture Sequence ID (NM). In 2.8 to 2.9 only. */
  PreferredSpecimenAttribtureSequenceID = 17,
  /** OM4-18 Taxonomic Classification Code (CWE). In 2.8 to 2.9 only. */
  TaxonomicClassificationCode = 18,
}
