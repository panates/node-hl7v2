/**
 * Component positions of the PCF data type (Pre-certification Required), every version together.
 * Defined in 2.3.1 to 2.4.
 */
export enum PCFType {
  /** PCF-1 pre-certification patient type (IS). */
  PreCertificationPatientType = 1,
  /** PCF-2 pre-certification required (ID). */
  PreCertificationRequired = 2,
  /** PCF-3 pre-certification window (TS). */
  PreCertificationWindow = 3,
}
