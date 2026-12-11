/**
 * Field positions of the PV2 segment (Patient Visit - Additional Information), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum PV2Segment {
  /** PV2-1 Prior Pending Location (PL). */
  PriorPendingLocation = 1,
  /** PV2-2 Accommodation Code (CWE). */
  AccommodationCode = 2,
  /** PV2-3 Admit Reason (CWE). */
  AdmitReason = 3,
  /** PV2-4 Transfer Reason (CWE). */
  TransferReason = 4,
  /** PV2-5 Patient Valuables (ST). */
  PatientValuables = 5,
  /** PV2-6 Patient Valuables Location (ST). */
  PatientValuablesLocation = 6,
  /** PV2-7 Visit User Code (CWE). */
  VisitUserCode = 7,
  /** PV2-8 Expected Admit Date/Time (DTM). */
  ExpectedAdmitDateTime = 8,
  /** PV2-9 Expected Discharge Date/Time (DTM). */
  ExpectedDischargeDateTime = 9,
  /** PV2-10 Estimated Length of Inpatient Stay (NM). In 2.3 to 2.9 only. */
  EstimatedLengthOfInpatientStay = 10,
  /** PV2-11 Actual Length of Inpatient Stay (NM). In 2.3 to 2.9 only. */
  ActualLengthOfInpatientStay = 11,
  /** PV2-12 Visit Description (ST). In 2.3 to 2.9 only. */
  VisitDescription = 12,
  /** PV2-13 Referral Source Code (XCN). In 2.3 to 2.9 only. */
  ReferralSourceCode = 13,
  /** PV2-14 Previous Service Date (DT). In 2.3 to 2.9 only. */
  PreviousServiceDate = 14,
  /** PV2-15 Employment Illness Related Indicator (ID). In 2.3 to 2.9 only. */
  EmploymentIllnessRelatedIndicator = 15,
  /** PV2-16 Purge Status Code (CWE). In 2.3 to 2.9 only. */
  PurgeStatusCode = 16,
  /** PV2-17 Purge Status Date (DT). In 2.3 to 2.9 only. */
  PurgeStatusDate = 17,
  /** PV2-18 Special Program Code (CWE). In 2.3 to 2.9 only. */
  SpecialProgramCode = 18,
  /** PV2-19 Retention Indicator (ID). In 2.3 to 2.9 only. */
  RetentionIndicator = 19,
  /** PV2-20 Expected Number of Insurance Plans (NM). In 2.3 to 2.9 only. */
  ExpectedNumberOfInsurancePlans = 20,
  /** PV2-21 Visit Publicity Code (CWE). In 2.3 to 2.9 only. */
  VisitPublicityCode = 21,
  /** PV2-22 Visit Protection Indicator (ID). In 2.3 to 2.9 only. */
  VisitProtectionIndicator = 22,
  /** PV2-23 Clinic Organization Name (XON). In 2.3 to 2.9 only. */
  ClinicOrganizationName = 23,
  /** PV2-24 Patient Status Code (CWE). In 2.3 to 2.9 only. */
  PatientStatusCode = 24,
  /** PV2-25 Visit Priority Code (CWE). In 2.3 to 2.9 only. */
  VisitPriorityCode = 25,
  /** PV2-26 Previous Treatment Date (DT). In 2.3 to 2.9 only. */
  PreviousTreatmentDate = 26,
  /** PV2-27 Expected Discharge Disposition (CWE). In 2.3 to 2.9 only. */
  ExpectedDischargeDisposition = 27,
  /** PV2-28 Signature on File Date (DT). In 2.3 to 2.9 only. */
  SignatureOnFileDate = 28,
  /** PV2-29 First Similar Illness Date (DT). In 2.3 to 2.9 only. */
  FirstSimilarIllnessDate = 29,
  /** PV2-30 Patient Charge Adjustment Code (CWE). In 2.3 to 2.9 only. */
  PatientChargeAdjustmentCode = 30,
  /** PV2-31 Recurring Service Code (CWE). In 2.3 to 2.9 only. */
  RecurringServiceCode = 31,
  /** PV2-32 Billing Media Code (ID). In 2.3 to 2.9 only. */
  BillingMediaCode = 32,
  /** PV2-33 Expected Surgery Date and Time (DTM). In 2.3 to 2.9 only. */
  ExpectedSurgeryDateAndTime = 33,
  /** PV2-34 Military Partnership Code (ID). In 2.3 to 2.9 only. */
  MilitaryPartnershipCode = 34,
  /** PV2-35 Military Non-Availability Code (ID). In 2.3 to 2.9 only. */
  MilitaryNonAvailabilityCode = 35,
  /** PV2-36 Newborn Baby Indicator (ID). In 2.3 to 2.9 only. */
  NewbornBabyIndicator = 36,
  /** PV2-37 Baby Detained Indicator (ID). In 2.3 to 2.9 only. */
  BabyDetainedIndicator = 37,
  /** PV2-38 Mode of Arrival Code (CWE). In 2.4 to 2.9 only. */
  ModeOfArrivalCode = 38,
  /** PV2-39 Recreational Drug Use Code (CWE). In 2.4 to 2.9 only. */
  RecreationalDrugUseCode = 39,
  /** PV2-40 Admission Level of Care Code (CWE). In 2.4 to 2.9 only. */
  AdmissionLevelOfCareCode = 40,
  /** PV2-41 Precaution Code (CWE). In 2.4 to 2.9 only. */
  PrecautionCode = 41,
  /** PV2-42 Patient Condition Code (CWE). In 2.4 to 2.9 only. */
  PatientConditionCode = 42,
  /** PV2-43 Living Will Code (CWE). In 2.4 to 2.9 only. */
  LivingWillCode = 43,
  /** PV2-44 Organ Donor Code (CWE). In 2.4 to 2.9 only. */
  OrganDonorCode = 44,
  /** PV2-45 Advance Directive Code (CWE). In 2.4 to 2.9 only. */
  AdvanceDirectiveCode = 45,
  /** PV2-46 Patient Status Effective Date (DT). In 2.4 to 2.9 only. */
  PatientStatusEffectiveDate = 46,
  /** PV2-47 Expected LOA Return Date/Time (DTM). In 2.4 to 2.9 only. */
  ExpectedLOAReturnDateTime = 47,
  /** PV2-48 Expected Pre-admission Testing Date/Time (DTM). In 2.5 to 2.9 only. */
  ExpectedPreAdmissionTestingDateTime = 48,
  /** PV2-49 Notify Clergy Code (CWE). In 2.5 to 2.9 only. */
  NotifyClergyCode = 49,
  /** PV2-50 Advance Directive Last Verified Date (DT). In 2.6 to 2.9 only. */
  AdvanceDirectiveLastVerifiedDate = 50,
}
