/**
 * Field positions of the PMT segment (Payment Information), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum PMTSegment {
  /** PMT-1 Payment/Remittance Advice Number (EI). */
  PaymentRemittanceAdviceNumber = 1,
  /** PMT-2 Payment/Remittance Effective Date/Time (DTM). */
  PaymentRemittanceEffectiveDateTime = 2,
  /** PMT-3 Payment/Remittance Expiration Date/Time (DTM). */
  PaymentRemittanceExpirationDateTime = 3,
  /** PMT-4 Payment Method (CWE). */
  PaymentMethod = 4,
  /** PMT-5 Payment/Remittance Date/Time (DTM). */
  PaymentRemittanceDateTime = 5,
  /** PMT-6 Payment/Remittance Amount (CP). */
  PaymentRemittanceAmount = 6,
  /** PMT-7 Check Number (EI). */
  CheckNumber = 7,
  /** PMT-8 Payee Bank Identification (XON). */
  PayeeBankIdentification = 8,
  /** PMT-9 Payee Transit Number (ST). */
  PayeeTransitNumber = 9,
  /** PMT-10 Payee Bank Account ID (CX). */
  PayeeBankAccountID = 10,
  /** PMT-11 Payment Organization (XON). */
  PaymentOrganization = 11,
  /** PMT-12 ESR-Code-Line (ST). */
  ESRCodeLine = 12,
}
