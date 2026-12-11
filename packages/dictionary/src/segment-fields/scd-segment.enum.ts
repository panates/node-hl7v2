/**
 * Field positions of the SCD segment (Anti-Microbial Cycle Data), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum SCDSegment {
  /** SCD-1 Cycle Start Time (TM). */
  CycleStartTime = 1,
  /** SCD-2 Cycle Count (NM). */
  CycleCount = 2,
  /** SCD-3 Temp Max (CQ). */
  TempMax = 3,
  /** SCD-4 Temp Min (CQ). */
  TempMin = 4,
  /** SCD-5 Load Number (NM). */
  LoadNumber = 5,
  /** SCD-6 Condition Time (CQ). */
  ConditionTime = 6,
  /** SCD-7 Sterilize Time (CQ). */
  SterilizeTime = 7,
  /** SCD-8 Exhaust Time (CQ). */
  ExhaustTime = 8,
  /** SCD-9 Total Cycle Time (CQ). */
  TotalCycleTime = 9,
  /** SCD-10 Device Status (CWE). */
  DeviceStatus = 10,
  /** SCD-11 Cycle Start Date/Time (DTM). */
  CycleStartDateTime = 11,
  /** SCD-12 Dry Time (CQ). */
  DryTime = 12,
  /** SCD-13 Leak Rate (CQ). */
  LeakRate = 13,
  /** SCD-14 Control Temperature (CQ). */
  ControlTemperature = 14,
  /** SCD-15 Sterilizer Temperature (CQ). */
  SterilizerTemperature = 15,
  /** SCD-16 Cycle Complete Time (TM). */
  CycleCompleteTime = 16,
  /** SCD-17 Under Temperature (CQ). */
  UnderTemperature = 17,
  /** SCD-18 Over Temperature (CQ). */
  OverTemperature = 18,
  /** SCD-19 Abort Cycle (CNE). */
  AbortCycle = 19,
  /** SCD-20 Alarm (CNE). */
  Alarm = 20,
  /** SCD-21 Long in Charge Phase (CNE). */
  LongInChargePhase = 21,
  /** SCD-22 Long in Exhaust Phase (CNE). */
  LongInExhaustPhase = 22,
  /** SCD-23 Long in Fast Exhaust Phase (CNE). */
  LongInFastExhaustPhase = 23,
  /** SCD-24 Reset (CNE). */
  Reset = 24,
  /** SCD-25 Operator - Unload (XCN). */
  OperatorUnload = 25,
  /** SCD-26 Door Open (CNE). */
  DoorOpen = 26,
  /** SCD-27 Reading Failure (CNE). */
  ReadingFailure = 27,
  /** SCD-28 Cycle Type (CWE). */
  CycleType = 28,
  /** SCD-29 Thermal Rinse Time (CQ). */
  ThermalRinseTime = 29,
  /** SCD-30 Wash Time (CQ). */
  WashTime = 30,
  /** SCD-31 Injection Rate (CQ). */
  InjectionRate = 31,
  /** SCD-32 Procedure Code (CNE). */
  ProcedureCode = 32,
  /** SCD-33 Patient Identifier List (CX). */
  PatientIdentifierList = 33,
  /** SCD-34 Attending Doctor (XCN). */
  AttendingDoctor = 34,
  /** SCD-35 Dilution Factor (SN). */
  DilutionFactor = 35,
  /** SCD-36 Fill Time (CQ). */
  FillTime = 36,
  /** SCD-37 Inlet Temperature (CQ). */
  InletTemperature = 37,
}
