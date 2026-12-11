/**
 * Field positions of the RXC segment (Pharmacy/Treatment Component Order), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RXCSegment {
  /** RXC-1 RX Component Type (ID). */
  RXComponentType = 1,
  /** RXC-2 Component Code (CWE). */
  ComponentCode = 2,
  /** RXC-3 Component Amount (NM). */
  ComponentAmount = 3,
  /** RXC-4 Component Units (CWE). */
  ComponentUnits = 4,
  /** RXC-5 Component Strength (NM). In 2.3 to 2.9 only. */
  ComponentStrength = 5,
  /** RXC-6 Component Strength Units (CWE). In 2.3 to 2.9 only. */
  ComponentStrengthUnits = 6,
  /** RXC-7 Supplementary Code (CWE). In 2.4 to 2.9 only. */
  SupplementaryCode = 7,
  /** RXC-8 Component Drug Strength Volume (NM). In 2.5 to 2.9 only. */
  ComponentDrugStrengthVolume = 8,
  /** RXC-9 Component Drug Strength Volume Units (CWE). In 2.5 to 2.9 only. */
  ComponentDrugStrengthVolumeUnits = 9,
  /** RXC-10 Dispense Amount (NM). In 2.8 to 2.9 only. */
  DispenseAmount = 10,
  /** RXC-11 Dispense Units (CWE). In 2.8 to 2.9 only. */
  DispenseUnits = 11,
}
