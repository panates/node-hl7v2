/**
 * Field positions of the RMI segment (Risk Management Incident), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum RMISegment {
  /** RMI-1 Risk Management Incident Code (CWE). */
  RiskManagementIncidentCode = 1,
  /** RMI-2 Date/Time Incident (DTM). */
  DateTimeIncident = 2,
  /** RMI-3 Incident Type Code (CWE). */
  IncidentTypeCode = 3,
}
