/**
 * Field positions of the OBR segment (Observation Request), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum OBRSegment {
  /** OBR-1 Set ID - OBR (SI). */
  SetID = 1,
  /** OBR-2 Placer Order Number (EI). */
  PlacerOrderNumber = 2,
  /** OBR-3 Filler Order Number (EI). */
  FillerOrderNumber = 3,
  /** OBR-4 Universal Service Identifier (CWE). */
  UniversalServiceIdentifier = 4,
  /** OBR-5 Priority (ID). In 2.1 to 2.6 only. */
  Priority = 5,
  /** OBR-6 Requested Date/Time (DTM). In 2.1 to 2.6 only. */
  RequestedDateTime = 6,
  /** OBR-7 Observation Date/Time # (DTM). */
  ObservationDateTime = 7,
  /** OBR-8 Observation End Date/Time # (DTM). */
  ObservationEndDateTime = 8,
  /** OBR-9 Collection Volume * (CQ). */
  CollectionVolume = 9,
  /** OBR-10 Collector Identifier * (XCN). */
  CollectorIdentifier = 10,
  /** OBR-11 Specimen Action Code * (ID). */
  SpecimenActionCode = 11,
  /** OBR-12 Danger Code (CWE). */
  DangerCode = 12,
  /** OBR-13 Relevant Clinical Information (CWE). */
  RelevantClinicalInformation = 13,
  /** OBR-14 Specimen Received Date/Time (DTM). In 2.1 to 2.6 only. */
  SpecimenReceivedDateTime = 14,
  /** OBR-15 Specimen Source (SPS). In 2.1 to 2.6 only. */
  SpecimenSource = 15,
  /** OBR-16 Ordering Provider (XCN). In 2.1 to 2.8.2 only. */
  OrderingProvider = 16,
  /** OBR-17 Order Callback Phone Number (XTN). */
  OrderCallbackPhoneNumber = 17,
  /** OBR-18 Placer Field 1 (ST). */
  PlacerField1 = 18,
  /** OBR-19 Placer Field 2 (ST). */
  PlacerField2 = 19,
  /** OBR-20 Filler Field 1 + (ST). */
  FillerField1 = 20,
  /** OBR-21 Filler Field 2 + (ST). */
  FillerField2 = 21,
  /** OBR-22 Results Rpt/Status Chng - Date/Time + (DTM). */
  ResultsRptStatusChngDateTime = 22,
  /** OBR-23 Charge to Practice + (MOC). */
  ChargeToPractice = 23,
  /** OBR-24 Diagnostic Serv Sect ID (ID). */
  DiagnosticServSectID = 24,
  /** OBR-25 Result Status + (ID). */
  ResultStatus = 25,
  /** OBR-26 Parent Result + (PRL). */
  ParentResult = 26,
  /** OBR-27 Quantity/Timing (TQ). In 2.1 to 2.6 only. */
  QuantityTiming = 27,
  /** OBR-28 Result Copies To (XCN). In 2.1 to 2.8.2 only. */
  ResultCopiesTo = 28,
  /** OBR-29 Parent Results Observation Identifier (EIP). */
  ParentResultObservationIdentifier = 29,
  /** OBR-30 Transportation Mode (ID). */
  TransportationMode = 30,
  /** OBR-31 Reason for Study (CWE). */
  ReasonForStudy = 31,
  /** OBR-32 Principal Result Interpreter + (NDL). In 2.1 to 2.8.2 only. */
  PrincipalResultInterpreter = 32,
  /** OBR-33 Assistant Result Interpreter + (NDL). In 2.1 to 2.8.2 only. */
  AssistantResultInterpreter = 33,
  /** OBR-34 Technician + (NDL). In 2.1 to 2.8.2 only. */
  Technician = 34,
  /** OBR-35 Transcriptionist + (NDL). In 2.1 to 2.8.2 only. */
  Transcriptionist = 35,
  /** OBR-36 Scheduled Date/Time + (DTM). */
  ScheduledDateTime = 36,
  /** OBR-37 Number of Sample Containers * (NM). In 2.3 to 2.9 only. */
  NumberOfSampleContainers = 37,
  /** OBR-38 Transport Logistics of Collected Sample * (CWE). In 2.3 to 2.9 only. */
  TransportLogisticsOfCollectedSample = 38,
  /** OBR-39 Collector's Comment * (CWE). In 2.3 to 2.9 only. */
  CollectorSComment = 39,
  /** OBR-40 Transport Arrangement Responsibility (CWE). In 2.3 to 2.9 only. */
  TransportArrangementResponsibility = 40,
  /** OBR-41 Transport Arranged (ID). In 2.3 to 2.9 only. */
  TransportArranged = 41,
  /** OBR-42 Escort Required (ID). In 2.3 to 2.9 only. */
  EscortRequired = 42,
  /** OBR-43 Planned Patient Transport Comment (CWE). In 2.3 to 2.9 only. */
  PlannedPatientTransportComment = 43,
  /** OBR-44 Procedure Code (CNE). In 2.3.1 to 2.9 only. */
  ProcedureCode = 44,
  /** OBR-45 Procedure Code Modifier (CNE). In 2.3.1 to 2.9 only. */
  ProcedureCodeModifier = 45,
  /** OBR-46 Placer Supplemental Service Information (CWE). In 2.4 to 2.9 only. */
  PlacerSupplementalServiceInformation = 46,
  /** OBR-47 Filler Supplemental Service Information (CWE). In 2.4 to 2.9 only. */
  FillerSupplementalServiceInformation = 47,
  /** OBR-48 Medically Necessary Duplicate Procedure Reason (CWE). In 2.5 to 2.9 only. */
  MedicallyNecessaryDuplicateProcedureReason = 48,
  /** OBR-49 Result Handling (CWE). In 2.5 to 2.9 only. */
  ResultHandling = 49,
  /** OBR-50 Parent Universal Service Identifier (CWE). In 2.5.1 to 2.8.2 only. */
  ParentUniversalServiceIdentifier = 50,
  /** OBR-51 Observation Group ID (EI). In 2.7 to 2.9 only. */
  ObservationGroupID = 51,
  /** OBR-52 Parent Observation Group ID (EI). In 2.7 to 2.9 only. */
  ParentObservationGroupID = 52,
  /** OBR-53 Alternate Placer Order Number (CX). In 2.7 to 2.9 only. */
  AlternatePlacerOrderNumber = 53,
  /** OBR-54 Parent Order (EIP). In 2.7.1 to 2.9 only. */
  ParentOrder = 54,
  /** OBR-55 Action Code (ID). In 2.9 only. */
  ActionCode = 55,
}
