/**
 * Field positions of the PV1 segment (Patient Visit), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum PV1Segment {
  /** PV1-1 Set ID - PV1 (SI). */
  SetID = 1,
  /** PV1-2 Patient Class (CWE). */
  PatientClass = 2,
  /** PV1-3 Assigned Patient Location (PL). */
  AssignedPatientLocation = 3,
  /** PV1-4 Admission Type (CWE). */
  AdmissionType = 4,
  /** PV1-5 Preadmit Number (CX). */
  PreadmitNumber = 5,
  /** PV1-6 Prior Patient Location (PL). */
  PriorPatientLocation = 6,
  /** PV1-7 Attending Doctor (XCN). */
  AttendingDoctor = 7,
  /** PV1-8 Referring Doctor (XCN). */
  ReferringDoctor = 8,
  /** PV1-9 Consulting Doctor (XCN). */
  ConsultingDoctor = 9,
  /** PV1-10 Hospital Service (CWE). */
  HospitalService = 10,
  /** PV1-11 Temporary Location (PL). */
  TemporaryLocation = 11,
  /** PV1-12 Preadmit Test Indicator (CWE). */
  PreadmitTestIndicator = 12,
  /** PV1-13 Re-admission Indicator (CWE). */
  ReAdmissionIndicator = 13,
  /** PV1-14 Admit Source (CWE). */
  AdmitSource = 14,
  /** PV1-15 Ambulatory Status (CWE). */
  AmbulatoryStatus = 15,
  /** PV1-16 VIP Indicator (CWE). */
  VIPIndicator = 16,
  /** PV1-17 Admitting Doctor (XCN). */
  AdmittingDoctor = 17,
  /** PV1-18 Patient Type (CWE). */
  PatientType = 18,
  /** PV1-19 Visit Number (CX). */
  VisitNumber = 19,
  /** PV1-20 Financial Class (FC). */
  FinancialClass = 20,
  /** PV1-21 Charge Price Indicator (CWE). */
  ChargePriceIndicator = 21,
  /** PV1-22 Courtesy Code (CWE). */
  CourtesyCode = 22,
  /** PV1-23 Credit Rating (CWE). */
  CreditRating = 23,
  /** PV1-24 Contract Code (CWE). */
  ContractCode = 24,
  /** PV1-25 Contract Effective Date (DT). */
  ContractEffectiveDate = 25,
  /** PV1-26 Contract Amount (NM). */
  ContractAmount = 26,
  /** PV1-27 Contract Period (NM). */
  ContractPeriod = 27,
  /** PV1-28 Interest Code (CWE). */
  InterestCode = 28,
  /** PV1-29 Transfer to Bad Debt Code (CWE). */
  TransferToBadDebtCode = 29,
  /** PV1-30 Transfer to Bad Debt Date (DT). */
  TransferToBadDebtDate = 30,
  /** PV1-31 Bad Debt Agency Code (CWE). */
  BadDebtAgencyCode = 31,
  /** PV1-32 Bad Debt Transfer Amount (NM). */
  BadDebtTransferAmount = 32,
  /** PV1-33 Bad Debt Recovery Amount (NM). */
  BadDebtRecoveryAmount = 33,
  /** PV1-34 Delete Account Indicator (CWE). */
  DeleteAccountIndicator = 34,
  /** PV1-35 Delete Account Date (DT). */
  DeleteAccountDate = 35,
  /** PV1-36 Discharge Disposition (CWE). */
  DischargeDisposition = 36,
  /** PV1-37 Discharged to Location (DLD). */
  DischargedToLocation = 37,
  /** PV1-38 Diet Type (CWE). */
  DietType = 38,
  /** PV1-39 Servicing Facility (CWE). */
  ServicingFacility = 39,
  /** PV1-40 Bed Status (IS). In 2.1 to 2.6 only. */
  BedStatus = 40,
  /** PV1-41 Account Status (CWE). */
  AccountStatus = 41,
  /** PV1-42 Pending Location (PL). */
  PendingLocation = 42,
  /** PV1-43 Prior Temporary Location (PL). */
  PriorTemporaryLocation = 43,
  /** PV1-44 Admit Date/Time (DTM). */
  AdmitDateTime = 44,
  /** PV1-45 Discharge Date/Time (DTM). */
  DischargeDateTime = 45,
  /** PV1-46 Current Patient Balance (NM). */
  CurrentPatientBalance = 46,
  /** PV1-47 Total Charges (NM). */
  TotalCharges = 47,
  /** PV1-48 Total Adjustments (NM). */
  TotalAdjustments = 48,
  /** PV1-49 Total Payments (NM). */
  TotalPayments = 49,
  /** PV1-50 Alternate Visit ID (CX). In 2.2 to 2.9 only. */
  AlternateVisitID = 50,
  /** PV1-51 Visit Indicator (CWE). In 2.3 to 2.9 only. */
  VisitIndicator = 51,
  /** PV1-52 Other Healthcare Provider (XCN). In 2.3 to 2.6 only. */
  OtherHealthcareProvider = 52,
  /** PV1-53 Service Episode Description (ST). In 2.7 to 2.9 only. */
  ServiceEpisodeDescription = 53,
  /** PV1-54 Service Episode Identifier (CX). In 2.7 to 2.9 only. */
  ServiceEpisodeIdentifier = 54,
}
