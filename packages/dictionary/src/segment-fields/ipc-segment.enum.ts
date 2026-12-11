/**
 * Field positions of the IPC segment (Imaging Procedure Control Segment), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum IPCSegment {
  /** IPC-1 Accession Identifier (EI). */
  AccessionIdentifier = 1,
  /** IPC-2 Requested Procedure ID (EI). */
  RequestedProcedureID = 2,
  /** IPC-3 Study Instance UID (EI). */
  StudyInstanceUID = 3,
  /** IPC-4 Scheduled Procedure Step ID (EI). */
  ScheduledProcedureStepID = 4,
  /** IPC-5 Modality (CWE). */
  Modality = 5,
  /** IPC-6 Protocol Code (CWE). */
  ProtocolCode = 6,
  /** IPC-7 Scheduled Station Name (EI). */
  ScheduledStationName = 7,
  /** IPC-8 Scheduled Procedure Step Location (CWE). */
  ScheduledProcedureStepLocation = 8,
  /** IPC-9 Scheduled Station AE Title (ST). */
  ScheduledStationAETitle = 9,
  /** IPC-10 Action Code (ID). In 2.9 only. */
  ActionCode = 10,
}
