/**
 * Field positions of the ORC segment (Common Order), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum ORCSegment {
  /** ORC-1 Order Control (ID). */
  OrderControl = 1,
  /** ORC-2 Placer Order Number (EI). */
  PlacerOrderNumber = 2,
  /** ORC-3 Filler Order Number (EI). */
  FillerOrderNumber = 3,
  /** ORC-4 Placer Order Group Number (EI). */
  PlacerGroupNumber = 4,
  /** ORC-5 Order Status (ID). */
  OrderStatus = 5,
  /** ORC-6 Response Flag (ID). */
  ResponseFlag = 6,
  /** ORC-7 Quantity/Timing (TQ). In 2.1 to 2.6 only. */
  QuantityTiming = 7,
  /** ORC-8 Parent Order (EIP). */
  ParentOrder = 8,
  /** ORC-9 Date/Time of Order Event (DTM). */
  DateTimeOfTransaction = 9,
  /** ORC-10 Entered By (XCN). In 2.1 to 2.8.2 only. */
  EnteredBy = 10,
  /** ORC-11 Verified By (XCN). In 2.1 to 2.8.2 only. */
  VerifiedBy = 11,
  /** ORC-12 Ordering Provider (XCN). In 2.1 to 2.8.2 only. */
  OrderingProvider = 12,
  /** ORC-13 Enterer's Location (PL). */
  EntererSLocation = 13,
  /** ORC-14 Call Back Phone Number (XTN). */
  CallBackPhoneNumber = 14,
  /** ORC-15 Order Effective Date/Time (DTM). In 2.2 to 2.9 only. */
  OrderEffectiveDateTime = 15,
  /** ORC-16 Order Control Code Reason (CWE). In 2.2 to 2.9 only. */
  OrderControlCodeReason = 16,
  /** ORC-17 Entering Organization (CWE). In 2.2 to 2.8.2 only. */
  EnteringOrganization = 17,
  /** ORC-18 Entering Device (CWE). In 2.2 to 2.8.2 only. */
  EnteringDevice = 18,
  /** ORC-19 Action By (XCN). In 2.2 to 2.8.2 only. */
  ActionBy = 19,
  /** ORC-20 Advanced Beneficiary Notice Code (CWE). In 2.3.1 to 2.9 only. */
  AdvancedBeneficiaryNoticeCode = 20,
  /** ORC-21 Ordering Facility Name (XON). In 2.3.1 to 2.8.2 only. */
  OrderingFacilityName = 21,
  /** ORC-22 Ordering Facility Address (XAD). In 2.3.1 to 2.8.2 only. */
  OrderingFacilityAddress = 22,
  /** ORC-23 Ordering Facility Phone Number (XTN). In 2.3.1 to 2.8.2 only. */
  OrderingFacilityPhoneNumber = 23,
  /** ORC-24 Ordering Provider Address (XAD). In 2.3.1 to 2.8.2 only. */
  OrderingProviderAddress = 24,
  /** ORC-25 Order Status Modifier (CWE). In 2.4 to 2.9 only. */
  OrderStatusModifier = 25,
  /** ORC-26 Advanced Beneficiary Notice Override Reason (CWE). In 2.5 to 2.9 only. */
  AdvancedBeneficiaryNoticeOverrideReason = 26,
  /** ORC-27 Filler's Expected Availability Date/Time (DTM). In 2.5 to 2.9 only. */
  FillerSExpectedAvailabilityDateTime = 27,
  /** ORC-28 Confidentiality Code (CWE). In 2.5 to 2.9 only. */
  ConfidentialityCode = 28,
  /** ORC-29 Order Type (CWE). In 2.5 to 2.9 only. */
  OrderType = 29,
  /** ORC-30 Enterer Authorization Mode (CNE). In 2.5 to 2.9 only. */
  EntererAuthorizationMode = 30,
  /** ORC-31 Parent Universal Service Identifier (CWE). In 2.5.1 to 2.8.2 only. */
  ParentUniversalServiceIdentifier = 31,
  /** ORC-32 Advanced Beneficiary Notice Date (DT). In 2.7 to 2.9 only. */
  AdvancedBeneficiaryNoticeDate = 32,
  /** ORC-33 Alternate Placer Order Number (CX). In 2.7 to 2.9 only. */
  AlternatePlacerOrderNumber = 33,
  /** ORC-34 Order Workflow Profile (CWE). In 2.8 to 2.9 only. */
  OrderWorkflowProfile = 34,
  /** ORC-35 Action Code (ID). In 2.9 only. */
  ActionCode = 35,
  /** ORC-36 Order Status Date Range (DR). In 2.9 only. */
  OrderStatusDateRange = 36,
  /** ORC-37 Order Creation Date/Time (DTM). In 2.9 only. */
  OrderCreationDateTime = 37,
  /** ORC-38 Filler Order Group Number (EI). In 2.9 only. */
  FillerOrderGroupNumber = 38,
}
