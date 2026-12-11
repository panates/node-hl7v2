/**
 * Field positions of the PSL segment (Product/Service Line Item), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum PSLSegment {
  /** PSL-1 Provider Product/Service Line Item Number (EI). */
  ProviderProductServiceLineItemNumber = 1,
  /** PSL-2 Payer Product/Service Line Item Number (EI). */
  PayerProductServiceLineItemNumber = 2,
  /** PSL-3 Product/Service Line Item Sequence Number (SI). */
  ProductServiceLineItemSequenceNumber = 3,
  /** PSL-4 Provider Tracking ID (EI). */
  ProviderTrackingID = 4,
  /** PSL-5 Payer Tracking ID (EI). */
  PayerTrackingID = 5,
  /** PSL-6 Product/Service Line Item Status (CWE). */
  ProductServiceLineItemStatus = 6,
  /** PSL-7 Product/Service Code (CWE). */
  ProductServiceCode = 7,
  /** PSL-8 Product/Service Code Modifier (CWE). */
  ProductServiceCodeModifier = 8,
  /** PSL-9 Product/Service Code Description (ST). */
  ProductServiceCodeDescription = 9,
  /** PSL-10 Product/Service Effective Date (DTM). */
  ProductServiceEffectiveDate = 10,
  /** PSL-11 Product/Service Expiration Date (DTM). */
  ProductServiceExpirationDate = 11,
  /** PSL-12 Product/Service Quantity (CQ). */
  ProductServiceQuantity = 12,
  /** PSL-13 Product/Service Unit Cost (CP). */
  ProductServiceUnitCost = 13,
  /** PSL-14 Number of Items per Unit (NM). */
  NumberOfItemsPerUnit = 14,
  /** PSL-15 Product/Service Gross Amount (CP). */
  ProductServiceGrossAmount = 15,
  /** PSL-16 Product/Service Billed Amount (CP). */
  ProductServiceBilledAmount = 16,
  /** PSL-17 Product/Service Clarification Code Type (CWE). */
  ProductServiceClarificationCodeType = 17,
  /** PSL-18 Product/Service Clarification Code Value (ST). */
  ProductServiceClarificationCodeValue = 18,
  /** PSL-19 Health Document Reference Identifier (EI). */
  HealthDocumentReferenceIdentifier = 19,
  /** PSL-20 Processing Consideration Code (CWE). */
  ProcessingConsiderationCode = 20,
  /** PSL-21 Restricted Disclosure Indicator (ID). */
  RestrictedDisclosureIndicator = 21,
  /** PSL-22 Related Product/Service Code Indicator (CWE). */
  RelatedProductServiceCodeIndicator = 22,
  /** PSL-23 Product/Service Amount for Physician (CP). */
  ProductServiceAmountForPhysician = 23,
  /** PSL-24 Product/Service Cost Factor (NM). */
  ProductServiceCostFactor = 24,
  /** PSL-25 Cost Center (CX). */
  CostCenter = 25,
  /** PSL-26 Billing Period (DR). */
  BillingPeriod = 26,
  /** PSL-27 Days without Billing (NM). */
  DaysWithoutBilling = 27,
  /** PSL-28 Session-No (NM). */
  SessionNo = 28,
  /** PSL-29 Executing Physician ID (XCN). */
  ExecutingPhysicianID = 29,
  /** PSL-30 Responsible Physician ID (XCN). */
  ResponsiblePhysicianID = 30,
  /** PSL-31 Role Executing Physician (CWE). */
  RoleExecutingPhysician = 31,
  /** PSL-32 Medical Role Executing Physician (CWE). */
  MedicalRoleExecutingPhysician = 32,
  /** PSL-33 Side of body (CWE). */
  SideOfBody = 33,
  /** PSL-34 Number of TP's PP (NM). */
  NumberOfTPSPP = 34,
  /** PSL-35 TP-Value PP (CP). */
  TPValuePP = 35,
  /** PSL-36 Internal Scaling Factor PP (NM). */
  InternalScalingFactorPP = 36,
  /** PSL-37 External Scaling Factor PP (NM). */
  ExternalScalingFactorPP = 37,
  /** PSL-38 Amount PP (CP). */
  AmountPP = 38,
  /** PSL-39 Number of TP's Technical Part (NM). */
  NumberOfTPSTechnicalPart = 39,
  /** PSL-40 TP-Value Technical Part (CP). */
  TPValueTechnicalPart = 40,
  /** PSL-41 Internal Scaling Factor Technical Part (NM). */
  InternalScalingFactorTechnicalPart = 41,
  /** PSL-42 External Scaling Factor Technical Part (NM). */
  ExternalScalingFactorTechnicalPart = 42,
  /** PSL-43 Amount Technical Part (CP). */
  AmountTechnicalPart = 43,
  /** PSL-44 Total Amount Professional Part + Technical Part (CP). */
  TotalAmountProfessionalPartTechnicalPart = 44,
  /** PSL-45 VAT-Rate (NM). */
  VATRate = 45,
  /** PSL-46 Main-Service (ID). */
  MainService = 46,
  /** PSL-47 Validation (ID). */
  Validation = 47,
  /** PSL-48 Comment (ST). */
  Comment = 48,
}
