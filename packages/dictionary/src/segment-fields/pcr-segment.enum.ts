/**
 * Field positions of the PCR segment (Possible Causal Relationship), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PCRSegment {
  /** PCR-1 Implicated Product (CWE). */
  ImplicatedProduct = 1,
  /** PCR-2 Generic Product (IS). */
  GenericProduct = 2,
  /** PCR-3 Product Class (CWE). */
  ProductClass = 3,
  /** PCR-4 Total Duration Of Therapy (CQ). */
  TotalDurationOfTherapy = 4,
  /** PCR-5 Product Manufacture Date (DTM). */
  ProductManufactureDate = 5,
  /** PCR-6 Product Expiration Date (DTM). */
  ProductExpirationDate = 6,
  /** PCR-7 Product Implantation Date (DTM). */
  ProductImplantationDate = 7,
  /** PCR-8 Product Explantation Date (DTM). */
  ProductExplantationDate = 8,
  /** PCR-9 Single Use Device (CWE). */
  SingleUseDevice = 9,
  /** PCR-10 Indication For Product Use (CWE). */
  IndicationForProductUse = 10,
  /** PCR-11 Product Problem (CWE). */
  ProductProblem = 11,
  /** PCR-12 Product Serial/Lot Number (ST). */
  ProductSerialLotNumber = 12,
  /** PCR-13 Product Available For Inspection (CWE). */
  ProductAvailableForInspection = 13,
  /** PCR-14 Product Evaluation Performed (CWE). */
  ProductEvaluationPerformed = 14,
  /** PCR-15 Product Evaluation Status (CWE). */
  ProductEvaluationStatus = 15,
  /** PCR-16 Product Evaluation Results (CWE). */
  ProductEvaluationResults = 16,
  /** PCR-17 Evaluated Product Source (ID). */
  EvaluatedProductSource = 17,
  /** PCR-18 Date Product Returned To Manufacturer (DTM). */
  DateProductReturnedToManufacturer = 18,
  /** PCR-19 Device Operator Qualifications (ID). */
  DeviceOperatorQualifications = 19,
  /** PCR-20 Relatedness Assessment (ID). */
  RelatednessAssessment = 20,
  /** PCR-21 Action Taken In Response To The Event (ID). */
  ActionTakenInResponseToTheEvent = 21,
  /** PCR-22 Event Causality Observations (ID). */
  EventCausalityObservations = 22,
  /** PCR-23 Indirect Exposure Mechanism (ID). */
  IndirectExposureMechanism = 23,
}
