/**
 * Field positions of the SDD segment (Sterilization Device Data), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum SDDSegment {
  /** SDD-1 Lot Number (EI). */
  LotNumber = 1,
  /** SDD-2 Device Number (EI). */
  DeviceNumber = 2,
  /** SDD-3 Device Name (ST). */
  DeviceName = 3,
  /** SDD-4 Device Data State (CWE). */
  DeviceDataState = 4,
  /** SDD-5 Load Status (CWE). */
  LoadStatus = 5,
  /** SDD-6 Control Code (NM). */
  ControlCode = 6,
  /** SDD-7 Operator Name (ST). */
  OperatorName = 7,
}
