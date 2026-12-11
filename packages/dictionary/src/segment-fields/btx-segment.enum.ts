/**
 * Field positions of the BTX segment (Blood Product Transfusion/Disposition), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum BTXSegment {
  /** BTX-1 Set ID - BTX (SI). */
  SetID = 1,
  /** BTX-2 BC Donation ID (EI). */
  BCDonationID = 2,
  /** BTX-3 BC Component (CNE). */
  BCComponent = 3,
  /** BTX-4 BC Blood Group (CNE). */
  BCBloodGroup = 4,
  /** BTX-5 CP Commercial Product (CWE). */
  CPCommercialProduct = 5,
  /** BTX-6 CP Manufacturer (XON). */
  CPManufacturer = 6,
  /** BTX-7 CP Lot Number (EI). */
  CPLotNumber = 7,
  /** BTX-8 BP Quantity (NM). */
  BPQuantity = 8,
  /** BTX-9 BP Amount (NM). */
  BPAmount = 9,
  /** BTX-10 BP Units (CWE). */
  BPUnits = 10,
  /** BTX-11 BP Transfusion/Disposition Status (CWE). */
  BPTransfusionDispositionStatus = 11,
  /** BTX-12 BP Message Status (ID). */
  BPMessageStatus = 12,
  /** BTX-13 BP Date/Time of Status (DTM). */
  BPDateTimeOfStatus = 13,
  /** BTX-14 BP Transfusion Administrator (XCN). */
  BPTransfusionAdministrator = 14,
  /** BTX-15 BP Transfusion Verifier (XCN). */
  BPTransfusionVerifier = 15,
  /** BTX-16 BP Transfusion Start Date/Time of Status (DTM). */
  BPTransfusionStartDateTimeOfStatus = 16,
  /** BTX-17 BP Transfusion End Date/Time of Status (DTM). */
  BPTransfusionEndDateTimeOfStatus = 17,
  /** BTX-18 BP Adverse Reaction Type (CWE). */
  BPAdverseReactionType = 18,
  /** BTX-19 BP Transfusion Interrupted Reason (CWE). */
  BPTransfusionInterruptedReason = 19,
  /** BTX-20 BP Unique ID (EI). In 2.8 to 2.9 only. */
  BPUniqueID = 20,
  /** BTX-21 Action Code (ID). In 2.9 only. */
  ActionCode = 21,
}
