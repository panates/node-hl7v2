/**
 * Field positions of the IPR segment (Invoice Processing Results), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum IPRSegment {
  /** IPR-1 IPR Identifier (EI). */
  IPRIdentifier = 1,
  /** IPR-2 Provider Cross Reference Identifier (EI). */
  ProviderCrossReferenceIdentifier = 2,
  /** IPR-3 Payer Cross Reference Identifier (EI). */
  PayerCrossReferenceIdentifier = 3,
  /** IPR-4 IPR Status (CWE). */
  IPRStatus = 4,
  /** IPR-5 IPR Date/Time (DTM). */
  IPRDateTime = 5,
  /** IPR-6 Adjudicated/Paid Amount (CP). */
  AdjudicatedPaidAmount = 6,
  /** IPR-7 Expected Payment Date/Time (DTM). */
  ExpectedPaymentDateTime = 7,
  /** IPR-8 IPR Checksum (ST). */
  IPRChecksum = 8,
}
