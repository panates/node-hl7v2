/**
 * Field positions of the PM1 segment, every version together.
 * Defined in 2.8.2 to 2.9.
 */
export enum PM1Segment {
  /** PM1-1 Health Plan ID (CWE). */
  HealthPlanID = 1,
  /** PM1-2 Insurance Company ID (CX). */
  InsuranceCompanyID = 2,
  /** PM1-3 Insurance Company Name (XON). */
  InsuranceCompanyName = 3,
  /** PM1-4 Insurance Company Address (XAD). */
  InsuranceCompanyAddress = 4,
  /** PM1-5 Insurance Co Contact Person (XPN). */
  InsuranceCoContactPerson = 5,
  /** PM1-6 Insurance Co Phone Number (XTN). */
  InsuranceCoPhoneNumber = 6,
  /** PM1-7 Group Number (ST). */
  GroupNumber = 7,
  /** PM1-8 Group Name (XON). */
  GroupName = 8,
  /** PM1-9 Plan Effective Date (DT). */
  PlanEffectiveDate = 9,
  /** PM1-10 Plan Expiration Date (DT). */
  PlanExpirationDate = 10,
  /** PM1-11 Patient DOB Required (ID). */
  PatientDOBRequired = 11,
  /** PM1-12 Patient Gender Required (ID). */
  PatientGenderRequired = 12,
  /** PM1-13 Patient Relationship Required (ID). */
  PatientRelationshipRequired = 13,
  /** PM1-14 Patient Signature Required (ID). */
  PatientSignatureRequired = 14,
  /** PM1-15 Diagnosis Required (ID). */
  DiagnosisRequired = 15,
  /** PM1-16 Service Required (ID). */
  ServiceRequired = 16,
  /** PM1-17 Patient Name Required (ID). */
  PatientNameRequired = 17,
  /** PM1-18 Patient Address Required (ID). */
  PatientAddressRequired = 18,
  /** PM1-19 Subscribers Name Required (ID). */
  SubscribersNameRequired = 19,
  /** PM1-20 Workman's Comp Indicator (ID). */
  WorkmanSCompIndicator = 20,
  /** PM1-21 Bill Type Required (ID). */
  BillTypeRequired = 21,
  /** PM1-22 Commercial Carrier Name and Address Required (ID). */
  CommercialCarrierNameAndAddressRequired = 22,
  /** PM1-23 Policy Number Pattern (ST). */
  PolicyNumberPattern = 23,
  /** PM1-24 Group Number Pattern (ST). */
  GroupNumberPattern = 24,
}
