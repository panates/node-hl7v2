/**
 * Field positions of the ADJ segment (Adjustment), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum ADJSegment {
  /** ADJ-1 Provider Adjustment Number (EI). */
  ProviderAdjustmentNumber = 1,
  /** ADJ-2 Payer Adjustment Number (EI). */
  PayerAdjustmentNumber = 2,
  /** ADJ-3 Adjustment Sequence Number (SI). */
  AdjustmentSequenceNumber = 3,
  /** ADJ-4 Adjustment Category (CWE). */
  AdjustmentCategory = 4,
  /** ADJ-5 Adjustment Amount (CP). */
  AdjustmentAmount = 5,
  /** ADJ-6 Adjustment Quantity (CQ). */
  AdjustmentQuantity = 6,
  /** ADJ-7 Adjustment Reason PA (CWE). */
  AdjustmentReasonPA = 7,
  /** ADJ-8 Adjustment Description (ST). */
  AdjustmentDescription = 8,
  /** ADJ-9 Original Value (NM). */
  OriginalValue = 9,
  /** ADJ-10 Substitute Value (NM). */
  SubstituteValue = 10,
  /** ADJ-11 Adjustment Action (CWE). */
  AdjustmentAction = 11,
  /** ADJ-12 Provider Adjustment Number Cross Reference (EI). */
  ProviderAdjustmentNumberCrossReference = 12,
  /** ADJ-13 Provider Product/Service Line Item Number Cross Reference (EI). */
  ProviderProductServiceLineItemNumberCrossReference = 13,
  /** ADJ-14 Adjustment Date (DTM). */
  AdjustmentDate = 14,
  /** ADJ-15 Responsible Organization (XON). */
  ResponsibleOrganization = 15,
}
