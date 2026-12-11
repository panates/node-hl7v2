/**
 * Field positions of the PD1 segment (Patient Additional Demographic), every version together.
 * Defined in 2.1, 2.3 to 2.9.
 */
export enum PD1Segment {
  /** PD1-1 Living Dependency (CWE). */
  LivingDependency = 1,
  /** PD1-2 Living Arrangement (CWE). */
  LivingArrangement = 2,
  /** PD1-3 Patient Primary Facility (XON). */
  PatientPrimaryFacility = 3,
  /** PD1-4 Patient Primary Care Provider Name &amp; ID No. (XCN). In 2.1 to 2.6 only. */
  PatientPrimaryCareProviderNameIDNo = 4,
  /** PD1-5 Student Indicator (CWE). */
  StudentIndicator = 5,
  /** PD1-6 Handicap (CWE). */
  Handicap = 6,
  /** PD1-7 Living Will Code (CWE). */
  LivingWillCode = 7,
  /** PD1-8 Organ Donor Code (CWE). */
  OrganDonorCode = 8,
  /** PD1-9 Separate Bill (ID). */
  SeparateBill = 9,
  /** PD1-10 Duplicate Patient (CX). */
  DuplicatePatient = 10,
  /** PD1-11 Publicity Code (CWE). */
  PublicityCode = 11,
  /** PD1-12 Protection Indicator (ID). */
  ProtectionIndicator = 12,
  /** PD1-13 Protection Indicator Effective Date (DT). In 2.4 to 2.9 only. */
  ProtectionIndicatorEffectiveDate = 13,
  /** PD1-14 Place of Worship (XON). In 2.4 to 2.9 only. */
  PlaceOfWorship = 14,
  /** PD1-15 Advance Directive Code (CWE). In 2.4 to 2.9 only. */
  AdvanceDirectiveCode = 15,
  /** PD1-16 Immunization Registry Status (CWE). In 2.4 to 2.9 only. */
  ImmunizationRegistryStatus = 16,
  /** PD1-17 Immunization Registry Status Effective Date (DT). In 2.4 to 2.9 only. */
  ImmunizationRegistryStatusEffectiveDate = 17,
  /** PD1-18 Publicity Code Effective Date (DT). In 2.4 to 2.9 only. */
  PublicityCodeEffectiveDate = 18,
  /** PD1-19 Military Branch (CWE). In 2.4 to 2.9 only. */
  MilitaryBranch = 19,
  /** PD1-20 Military Rank/Grade (CWE). In 2.4 to 2.9 only. */
  MilitaryRankGrade = 20,
  /** PD1-21 Military Status (CWE). In 2.4 to 2.9 only. */
  MilitaryStatus = 21,
  /** PD1-22 Advance Directive Last Verified Date (DT). In 2.6 to 2.9 only. */
  AdvanceDirectiveLastVerifiedDate = 22,
  /** PD1-23 Retirement Date (DT). In 2.9 only. */
  RetirementDate = 23,
}
