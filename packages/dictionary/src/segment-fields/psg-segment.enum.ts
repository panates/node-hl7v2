/**
 * Field positions of the PSG segment (Product/Service Group), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum PSGSegment {
  /** PSG-1 Provider Product/Service Group Number (EI). */
  ProviderProductServiceGroupNumber = 1,
  /** PSG-2 Payer Product/Service Group Number (EI). */
  PayerProductServiceGroupNumber = 2,
  /** PSG-3 Product/Service Group Sequence Number (SI). */
  ProductServiceGroupSequenceNumber = 3,
  /** PSG-4 Adjudicate as Group (ID). */
  AdjudicateAsGroup = 4,
  /** PSG-5 Product/Service Group Billed Amount (CP). */
  ProductServiceGroupBilledAmount = 5,
  /** PSG-6 Product/Service Group Description (ST). */
  ProductServiceGroupDescription = 6,
}
