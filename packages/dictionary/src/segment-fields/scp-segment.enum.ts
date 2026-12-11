/**
 * Field positions of the SCP segment (Sterilizer Configuration (Anti-Microbial Devices)), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum SCPSegment {
  /** SCP-1 Number Of Decontamination/Sterilization Devices (NM). */
  NumberOfDecontaminationSterilizationDevices = 1,
  /** SCP-2 Labor Calculation Type (CWE). */
  LaborCalculationType = 2,
  /** SCP-3 Date Format (CWE). */
  DateFormat = 3,
  /** SCP-4 Device Number (EI). */
  DeviceNumber = 4,
  /** SCP-5 Device Name (ST). */
  DeviceName = 5,
  /** SCP-6 Device Model Name (ST). */
  DeviceModelName = 6,
  /** SCP-7 Device Type (CWE). */
  DeviceType = 7,
  /** SCP-8 Lot Control (CWE). */
  LotControl = 8,
}
