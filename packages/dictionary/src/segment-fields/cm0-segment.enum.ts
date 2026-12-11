/**
 * Field positions of the CM0 segment (Clinical Study Master), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CM0Segment {
  /** CM0-1 Set ID - CM0 (SI). */
  SetID = 1,
  /** CM0-2 Sponsor Study ID (EI). */
  SponsorStudyID = 2,
  /** CM0-3 Alternate Study ID (EI). */
  AlternateStudyID = 3,
  /** CM0-4 Title of Study (ST). */
  TitleOfStudy = 4,
  /** CM0-5 Chairman of Study (XCN). */
  ChairmanOfStudy = 5,
  /** CM0-6 Last IRB Approval Date (DT). */
  LastIRBApprovalDate = 6,
  /** CM0-7 Total Accrual to Date (NM). */
  TotalAccrualToDate = 7,
  /** CM0-8 Last Accrual Date (DT). */
  LastAccrualDate = 8,
  /** CM0-9 Contact for Study (XCN). */
  ContactForStudy = 9,
  /** CM0-10 Contact's Telephone Number (XTN). */
  ContactSTelephoneNumber = 10,
  /** CM0-11 Contact's Address (XAD). */
  ContactSAddress = 11,
}
