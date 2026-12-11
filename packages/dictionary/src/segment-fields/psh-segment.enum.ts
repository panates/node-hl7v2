/**
 * Field positions of the PSH segment (Product Summary Header), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PSHSegment {
  /** PSH-1 Report Type (ST). */
  ReportType = 1,
  /** PSH-2 Report Form Identifier (ST). */
  ReportFormIdentifier = 2,
  /** PSH-3 Report Date (DTM). */
  ReportDate = 3,
  /** PSH-4 Report Interval Start Date (DTM). */
  ReportIntervalStartDate = 4,
  /** PSH-5 Report Interval End Date (DTM). */
  ReportIntervalEndDate = 5,
  /** PSH-6 Quantity Manufactured (CQ). */
  QuantityManufactured = 6,
  /** PSH-7 Quantity Distributed (CQ). */
  QuantityDistributed = 7,
  /** PSH-8 Quantity Distributed Method (ID). */
  QuantityDistributedMethod = 8,
  /** PSH-9 Quantity Distributed Comment (FT). */
  QuantityDistributedComment = 9,
  /** PSH-10 Quantity in Use (CQ). */
  QuantityInUse = 10,
  /** PSH-11 Quantity in Use Method (ID). */
  QuantityInUseMethod = 11,
  /** PSH-12 Quantity in Use Comment (FT). */
  QuantityInUseComment = 12,
  /** PSH-13 Number of Product Experience Reports Filed by Facility (NM). */
  NumberOfProductExperienceReportsFiledByFacility = 13,
  /** PSH-14 Number of Product Experience Reports Filed by Distributor (NM). */
  NumberOfProductExperienceReportsFiledByDistributor = 14,
}
