/**
 * Field positions of the UB1 segment (UB82), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum UB1Segment {
  /** UB1-1 Set ID - UB1 (SI). In 2.1 to 2.6 only. */
  SetID = 1,
  /** UB1-2 Blood Deductible (43) (NM). In 2.1 to 2.5.1 only. */
  BloodDeductible = 2,
  /** UB1-3 Blood Furnished-Pints (NM). In 2.1 to 2.6 only. */
  BloodFurnishedPints = 3,
  /** UB1-4 Blood Replaced-Pints (NM). In 2.1 to 2.6 only. */
  BloodReplacedPints = 4,
  /** UB1-5 Blood Not Replaced-Pints (NM). In 2.1 to 2.6 only. */
  BloodNotReplacedPints = 5,
  /** UB1-6 Co-Insurance Days (NM). In 2.1 to 2.6 only. */
  CoInsuranceDays = 6,
  /** UB1-7 Condition Code (IS). In 2.1 to 2.6 only. */
  ConditionCode = 7,
  /** UB1-8 Covered Days (NM). In 2.1 to 2.6 only. */
  CoveredDays = 8,
  /** UB1-9 Non Covered Days (NM). In 2.1 to 2.6 only. */
  NonCoveredDays = 9,
  /** UB1-10 Value Amount &amp; Code (UVC). In 2.1 to 2.6 only. */
  ValueAmountCode = 10,
  /** UB1-11 Number Of Grace Days (NM). In 2.1 to 2.6 only. */
  NumberOfGraceDays = 11,
  /** UB1-12 Special Program Indicator (CWE). In 2.1 to 2.6 only. */
  SpecialProgramIndicator = 12,
  /** UB1-13 PSRO/UR Approval Indicator (CWE). In 2.1 to 2.6 only. */
  PSROURApprovalIndicator = 13,
  /** UB1-14 PSRO/UR Approved Stay-Fm (DT). In 2.1 to 2.6 only. */
  PSROURApprovedStayFm = 14,
  /** UB1-15 PSRO/UR Approved Stay-To (DT). In 2.1 to 2.6 only. */
  PSROURApprovedStayTo = 15,
  /** UB1-16 Occurrence (OCD). In 2.1 to 2.6 only. */
  Occurrence = 16,
  /** UB1-17 Occurrence Span (CWE). In 2.1 to 2.6 only. */
  OccurrenceSpan = 17,
  /** UB1-18 Occur Span Start Date (DT). In 2.1 to 2.6 only. */
  OccurSpanStartDate = 18,
  /** UB1-19 Occur Span End Date (DT). In 2.1 to 2.6 only. */
  OccurSpanEndDate = 19,
  /** UB1-20 UB-82 Locator 2 (ST). In 2.1 to 2.6 only. */
  UB82Locator2 = 20,
  /** UB1-21 UB-82 Locator 9 (ST). In 2.1 to 2.6 only. */
  UB82Locator9 = 21,
  /** UB1-22 UB-82 Locator 27 (ST). In 2.1 to 2.6 only. */
  UB82Locator27 = 22,
  /** UB1-23 UB-82 Locator 45 (ST). In 2.1 to 2.6 only. */
  UB82Locator45 = 23,
}
