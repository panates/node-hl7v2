/**
 * Field positions of the PSS segment (Product/Service Section), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum PSSSegment {
  /** PSS-1 Provider Product/Service Section Number (EI). */
  ProviderProductServiceSectionNumber = 1,
  /** PSS-2 Payer Product/Service Section Number (EI). */
  PayerProductServiceSectionNumber = 2,
  /** PSS-3 Product/Service Section Sequence Number (SI). */
  ProductServiceSectionSequenceNumber = 3,
  /** PSS-4 Billed Amount (CP). */
  BilledAmount = 4,
  /** PSS-5 Section Description or Heading (ST). */
  SectionDescriptionOrHeading = 5,
}
