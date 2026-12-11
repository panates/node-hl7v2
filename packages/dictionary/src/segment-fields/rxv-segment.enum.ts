/**
 * Field positions of the RXV segment, every version together.
 * Defined in 2.8 to 2.9.
 */
export enum RXVSegment {
  /** RXV-1 Set ID - RXV (SI). */
  SetID = 1,
  /** RXV-2 Bolus Type (ID). */
  BolusType = 2,
  /** RXV-3 Bolus Dose Amount (NM). */
  BolusDoseAmount = 3,
  /** RXV-4 Bolus Dose Amount Units (CWE). */
  BolusDoseAmountUnits = 4,
  /** RXV-5 Bolus Dose Volume (NM). */
  BolusDoseVolume = 5,
  /** RXV-6 Bolus Dose Volume Units (CWE). */
  BolusDoseVolumeUnits = 6,
  /** RXV-7 PCA Type (ID). */
  PCAType = 7,
  /** RXV-8 PCA Dose Amount (NM). */
  PCADoseAmount = 8,
  /** RXV-9 PCA Dose Amount Units (CWE). */
  PCADoseAmountUnits = 9,
  /** RXV-10 PCA Dose Amount Volume (NM). */
  PCADoseAmountVolume = 10,
  /** RXV-11 PCA Dose Amount Volume Units (CWE). */
  PCADoseAmountVolumeUnits = 11,
  /** RXV-12 Max Dose Amount (NM). */
  MaxDoseAmount = 12,
  /** RXV-13 Max Dose Amount Units (CWE). */
  MaxDoseAmountUnits = 13,
  /** RXV-14 Max Dose Amount Volume (NM). */
  MaxDoseAmountVolume = 14,
  /** RXV-15 Max Dose Amount Volume Units (CWE). */
  MaxDoseAmountVolumeUnits = 15,
  /** RXV-16 Max Dose per Time (CQ). */
  MaxDosePerTime = 16,
  /** RXV-17 Lockout Interval (CQ). */
  LockoutInterval = 17,
  /** RXV-18 Syringe Manufacturer (CWE). */
  SyringeManufacturer = 18,
  /** RXV-19 Syringe Model Number (CWE). */
  SyringeModelNumber = 19,
  /** RXV-20 Syringe Size (NM). */
  SyringeSize = 20,
  /** RXV-21 Syringe Size Units (CWE). */
  SyringeSizeUnits = 21,
  /** RXV-22 Action Code (ID). */
  ActionCode = 22,
}
