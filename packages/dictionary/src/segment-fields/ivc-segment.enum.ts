/**
 * Field positions of the IVC segment (Invoice Segment), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum IVCSegment {
  /** IVC-1 Provider Invoice Number (EI). */
  ProviderInvoiceNumber = 1,
  /** IVC-2 Payer Invoice Number (EI). */
  PayerInvoiceNumber = 2,
  /** IVC-3 Contract/Agreement Number (EI). */
  ContractAgreementNumber = 3,
  /** IVC-4 Invoice Control (CWE). */
  InvoiceControl = 4,
  /** IVC-5 Invoice Reason (CWE). */
  InvoiceReason = 5,
  /** IVC-6 Invoice Type (CWE). */
  InvoiceType = 6,
  /** IVC-7 Invoice Date/Time (DTM). */
  InvoiceDateTime = 7,
  /** IVC-8 Invoice Amount (CP). */
  InvoiceAmount = 8,
  /** IVC-9 Payment Terms (ST). */
  PaymentTerms = 9,
  /** IVC-10 Provider Organization (XON). */
  ProviderOrganization = 10,
  /** IVC-11 Payer Organization (XON). */
  PayerOrganization = 11,
  /** IVC-12 Attention (XCN). */
  Attention = 12,
  /** IVC-13 Last Invoice Indicator (ID). */
  LastInvoiceIndicator = 13,
  /** IVC-14 Invoice Booking Period (DTM). */
  InvoiceBookingPeriod = 14,
  /** IVC-15 Origin (ST). */
  Origin = 15,
  /** IVC-16 Invoice Fixed Amount (CP). */
  InvoiceFixedAmount = 16,
  /** IVC-17 Special Costs (CP). */
  SpecialCosts = 17,
  /** IVC-18 Amount for Doctors Treatment (CP). */
  AmountForDoctorsTreatment = 18,
  /** IVC-19 Responsible Physician (XCN). */
  ResponsiblePhysician = 19,
  /** IVC-20 Cost Center (CX). */
  CostCenter = 20,
  /** IVC-21 Invoice Prepaid Amount (CP). */
  InvoicePrepaidAmount = 21,
  /** IVC-22 Total Invoice Amount without Prepaid Amount (CP). */
  TotalInvoiceAmountWithoutPrepaidAmount = 22,
  /** IVC-23 Total-Amount of VAT (CP). */
  TotalAmountOfVAT = 23,
  /** IVC-24 VAT-Rates applied (NM). */
  VATRatesApplied = 24,
  /** IVC-25 Benefit Group (CWE). */
  BenefitGroup = 25,
  /** IVC-26 Provider Tax ID (ST). */
  ProviderTaxID = 26,
  /** IVC-27 Payer Tax ID (ST). */
  PayerTaxID = 27,
  /** IVC-28 Provider Tax Status (CWE). */
  ProviderTaxStatus = 28,
  /** IVC-29 Payer Tax Status (CWE). */
  PayerTaxStatus = 29,
  /** IVC-30 Sales Tax ID (ST). */
  SalesTaxID = 30,
}
