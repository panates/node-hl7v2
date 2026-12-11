/**
 * Field positions of the DON segment, every version together.
 * Defined in 2.8 to 2.9.
 */
export enum DONSegment {
  /** DON-1 Donation Identification Number - DIN (EI). */
  DonationIdentificationNumberDIN = 1,
  /** DON-2 Donation Type (CNE). */
  DonationType = 2,
  /** DON-3 Phlebotomy Start Date/Time (DTM). */
  PhlebotomyStartDateTime = 3,
  /** DON-4 Phlebotomy End Date/Time (DTM). */
  PhlebotomyEndDateTime = 4,
  /** DON-5 Donation Duration (NM). */
  DonationDuration = 5,
  /** DON-6 Donation Duration Units (CNE). */
  DonationDurationUnits = 6,
  /** DON-7 Intended Procedure Type (CNE). */
  IntendedProcedureType = 7,
  /** DON-8 Actual Procedure Type (CNE). */
  ActualProcedureType = 8,
  /** DON-9 Donor Eligibility Flag (ID). */
  DonorEligibilityFlag = 9,
  /** DON-10 Donor Eligibility Procedure Type (CNE). */
  DonorEligibilityProcedureType = 10,
  /** DON-11 Donor Eligibility Date (DTM). */
  DonorEligibilityDate = 11,
  /** DON-12 Process Interruption (CNE). */
  ProcessInterruption = 12,
  /** DON-13 Process Interruption Reason (CNE). */
  ProcessInterruptionReason = 13,
  /** DON-14 Phlebotomy Issue (CNE). */
  PhlebotomyIssue = 14,
  /** DON-15 Intended Recipient Blood Relative (ID). */
  IntendedRecipientBloodRelative = 15,
  /** DON-16 Intended Recipient Name (XPN). */
  IntendedRecipientName = 16,
  /** DON-17 Intended Recipient DOB (DTM). */
  IntendedRecipientDOB = 17,
  /** DON-18 Intended Recipient Facility (XON). */
  IntendedRecipientFacility = 18,
  /** DON-19 Intended Recipient Procedure Date (DTM). */
  IntendedRecipientProcedureDate = 19,
  /** DON-20 Intended Recipient Ordering Provider (XPN). */
  IntendedRecipientOrderingProvider = 20,
  /** DON-21 Phlebotomy Status (CNE). */
  PhlebotomyStatus = 21,
  /** DON-22 Arm Stick (CNE). */
  ArmStick = 22,
  /** DON-23 Bleed Start Phlebotomist (XPN). */
  BleedStartPhlebotomist = 23,
  /** DON-24 Bleed End Phlebotomist (XPN). */
  BleedEndPhlebotomist = 24,
  /** DON-25 Aphaeresis Type Machine (ST). */
  AphaeresisTypeMachine = 25,
  /** DON-26 Aphaeresis Machine Serial Number (ST). */
  AphaeresisMachineSerialNumber = 26,
  /** DON-27 Donor Reaction (ID). */
  DonorReaction = 27,
  /** DON-28 Final Review Staff ID (XPN). */
  FinalReviewStaffID = 28,
  /** DON-29 Final Review Date/Time (DTM). */
  FinalReviewDateTime = 29,
  /** DON-30 Number of Tubes Collected (NM). */
  NumberOfTubesCollected = 30,
  /** DON-31 Donation Sample Identifier (EI). */
  DonationSampleIdentifier = 31,
  /** DON-32 Donation Accept Staff (XCN). */
  DonationAcceptStaff = 32,
  /** DON-33 Donation Material Review Staff (XCN). */
  DonationMaterialReviewStaff = 33,
  /** DON-34 Action Code (ID). In 2.9 only. */
  ActionCode = 34,
}
