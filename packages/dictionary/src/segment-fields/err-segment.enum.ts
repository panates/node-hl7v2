/**
 * Field positions of the ERR segment (Error), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum ERRSegment {
  /** ERR-1 Error Code and Location (ELD). In 2.1 to 2.6 only. */
  ErrorCodeAndLocation = 1,
  /** ERR-2 Error Location (ERL). In 2.5 to 2.9 only. */
  ErrorLocation = 2,
  /** ERR-3 HL7 Error Code (CWE). In 2.5 to 2.9 only. */
  HL7ErrorCode = 3,
  /** ERR-4 Severity (ID). In 2.5 to 2.9 only. */
  Severity = 4,
  /** ERR-5 Application Error Code (CWE). In 2.5 to 2.9 only. */
  ApplicationErrorCode = 5,
  /** ERR-6 Application Error Parameter (ST). In 2.5 to 2.9 only. */
  ApplicationErrorParameter = 6,
  /** ERR-7 Diagnostic Information (TX). In 2.5 to 2.9 only. */
  DiagnosticInformation = 7,
  /** ERR-8 User Message (TX). In 2.5 to 2.9 only. */
  UserMessage = 8,
  /** ERR-9 Inform Person Indicator (CWE). In 2.5 to 2.9 only. */
  InformPersonIndicator = 9,
  /** ERR-10 Override Type (CWE). In 2.5 to 2.9 only. */
  OverrideType = 10,
  /** ERR-11 Override Reason Code (CWE). In 2.5 to 2.9 only. */
  OverrideReasonCode = 11,
  /** ERR-12 Help Desk Contact Point (XTN). In 2.5 to 2.9 only. */
  HelpDeskContactPoint = 12,
}
