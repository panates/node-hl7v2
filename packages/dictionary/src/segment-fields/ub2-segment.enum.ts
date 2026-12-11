/**
 * Field positions of the UB2 segment (Uniform Billing Data), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum UB2Segment {
  /** UB2-1 Set ID - UB2 (SI). */
  SetID = 1,
  /** UB2-2 Co-Insurance Days (9) (ST). */
  CoInsurance = 2,
  /** UB2-3 Condition Code (24-30) (CWE). */
  ConditionCode = 3,
  /** UB2-4 Covered Days (7) (ST). */
  CoveredDays = 4,
  /** UB2-5 Non-Covered Days (8) (ST). */
  NonCoveredDays = 5,
  /** UB2-6 Value Amount &amp; Code (39-41) (UVC). */
  ValueAmountCode = 6,
  /** UB2-7 Occurrence Code &amp; Date (32-35) (OCD). */
  OccurrenceCodeDate = 7,
  /** UB2-8 Occurrence Span Code/Dates (36) (OSP). */
  OccurrenceSpanCodeDates = 8,
  /** UB2-9 Uniform Billing Locator 2 (state) (ST). */
  UniformBillingLocator2 = 9,
  /** UB2-10 Uniform Billing Locator 11 (state) (ST). */
  UniformBilling11State = 10,
  /** UB2-11 Uniform Billing Locator 31 (national) (ST). */
  UniformBilling31National = 11,
  /** UB2-12 Document Control Number (ST). */
  DocumentControlNumber = 12,
  /** UB2-13 Uniform Billing Locator 49 (national) (ST). */
  UniformBilling49National = 13,
  /** UB2-14 Uniform Billing Locator 56 (state) (ST). */
  UniformBilling56State = 14,
  /** UB2-15 Uniform Billing Locator 57 (sational) (ST). */
  UniformBilling57National = 15,
  /** UB2-16 Uniform Billing Locator 78 (state) (ST). */
  UniformBilling78State = 16,
  /** UB2-17 Special Visit Count (NM). In 2.3 to 2.9 only. */
  SpecialVisitCount = 17,
}
