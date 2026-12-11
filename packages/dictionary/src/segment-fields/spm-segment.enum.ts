/**
 * Field positions of the SPM segment (Specimen), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum SPMSegment {
  /** SPM-1 Set ID - SPM (SI). */
  SetID = 1,
  /** SPM-2 Specimen Identifier (EIP). */
  SpecimenID = 2,
  /** SPM-3 Specimen Parent IDs (EIP). */
  SpecimenParentIDs = 3,
  /** SPM-4 Specimen Type (CWE). */
  SpecimenType = 4,
  /** SPM-5 Specimen Type Modifier (CWE). */
  SpecimenTypeModifier = 5,
  /** SPM-6 Specimen Additives (CWE). */
  SpecimenAdditives = 6,
  /** SPM-7 Specimen Collection Method (CWE). */
  SpecimenCollectionMethod = 7,
  /** SPM-8 Specimen Source Site (CWE). */
  SpecimenSourceSite = 8,
  /** SPM-9 Specimen Source Site Modifier (CWE). */
  SpecimenSourceSiteModifier = 9,
  /** SPM-10 Specimen Collection Site (CWE). */
  SpecimenCollectionSite = 10,
  /** SPM-11 Specimen Role (CWE). */
  SpecimenRole = 11,
  /** SPM-12 Specimen Collection Amount (CQ). */
  SpecimenCollectionAmount = 12,
  /** SPM-13 Grouped Specimen Count (NM). */
  GroupedSpecimenCount = 13,
  /** SPM-14 Specimen Description (ST). */
  SpecimenDescription = 14,
  /** SPM-15 Specimen Handling Code (CWE). */
  SpecimenHandlingCode = 15,
  /** SPM-16 Specimen Risk Code (CWE). */
  SpecimenRiskCode = 16,
  /** SPM-17 Specimen Collection Date/Time (DR). */
  SpecimenCollectionDateTime = 17,
  /** SPM-18 Specimen Received Date/Time (DTM). */
  SpecimenReceivedDateTime = 18,
  /** SPM-19 Specimen Expiration Date/Time (DTM). */
  SpecimenExpirationDateTime = 19,
  /** SPM-20 Specimen Availability (ID). */
  SpecimenAvailability = 20,
  /** SPM-21 Specimen Reject Reason (CWE). */
  SpecimenRejectReason = 21,
  /** SPM-22 Specimen Quality (CWE). */
  SpecimenQuality = 22,
  /** SPM-23 Specimen Appropriateness (CWE). */
  SpecimenAppropriateness = 23,
  /** SPM-24 Specimen Condition (CWE). */
  SpecimenCondition = 24,
  /** SPM-25 Specimen Current Quantity (CQ). */
  SpecimenCurrentQuantity = 25,
  /** SPM-26 Number of Specimen Containers (NM). */
  NumberOfSpecimenContainers = 26,
  /** SPM-27 Container Type (CWE). */
  ContainerType = 27,
  /** SPM-28 Container Condition (CWE). */
  ContainerCondition = 28,
  /** SPM-29 Specimen Child Role (CWE). */
  SpecimenChildRole = 29,
  /** SPM-30 Accession ID (CX). In 2.7 to 2.9 only. */
  AccessionID = 30,
  /** SPM-31 Other Specimen ID (CX). In 2.7 to 2.9 only. */
  OtherSpecimenID = 31,
  /** SPM-32 Shipment ID (EI). In 2.7 to 2.9 only. */
  ShipmentID = 32,
  /** SPM-33 Culture Start Date/Time (DTM). In 2.9 only. */
  CultureStartDateTime = 33,
  /** SPM-34 Culture Final Date/Time (DTM). In 2.9 only. */
  CultureFinalDateTime = 34,
  /** SPM-35 Action Code (ID). In 2.9 only. */
  ActionCode = 35,
}
