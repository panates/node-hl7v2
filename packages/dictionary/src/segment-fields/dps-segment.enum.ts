/**
 * Field positions of the DPS segment, every version together.
 * Defined in 2.8.2 to 2.9.
 */
export enum DPSSegment {
  /** DPS-1 Diagnosis Code - MCP (CWE). */
  DiagnosisCodeMCP = 1,
  /** DPS-2 Procedure Code (CWE). */
  ProcedureCode = 2,
  /** DPS-3 Effective Date/Time (DTM). */
  EffectiveDateTime = 3,
  /** DPS-4 Expiration Date/Time (DTM). */
  ExpirationDateTime = 4,
  /** DPS-5 Type of Limitation (CNE). */
  TypeOfLimitation = 5,
}
