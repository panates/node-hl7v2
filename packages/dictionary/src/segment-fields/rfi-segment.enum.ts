/**
 * Field positions of the RFI segment (Request for Information), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum RFISegment {
  /** RFI-1 Request Date (DTM). */
  RequestDate = 1,
  /** RFI-2 Response Due Date (DTM). */
  ResponseDueDate = 2,
  /** RFI-3 Patient Consent (ID). */
  PatientConsent = 3,
  /** RFI-4 Date Additional Information Was Submitted (DTM). */
  DateAdditionalInformationWasSubmitted = 4,
}
