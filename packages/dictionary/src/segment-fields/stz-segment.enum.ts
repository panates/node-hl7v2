/**
 * Field positions of the STZ segment (Sterilization Parameter), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum STZSegment {
  /** STZ-1 Sterilization Type (CWE). */
  SterilizationType = 1,
  /** STZ-2 Sterilization Cycle (CWE). */
  SterilizationCycle = 2,
  /** STZ-3 Maintenance Cycle (CWE). */
  MaintenanceCycle = 3,
  /** STZ-4 Maintenance Type (CWE). */
  MaintenanceType = 4,
}
