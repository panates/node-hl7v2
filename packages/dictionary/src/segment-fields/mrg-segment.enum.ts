/**
 * Field positions of the MRG segment (Merge Patient Information), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum MRGSegment {
  /** MRG-1 Prior Patient Identifier List (CX). */
  PriorPatientIdentifierList = 1,
  /** MRG-2 Prior Alternate Patient ID (CX). In 2.1 to 2.6 only. */
  PriorAlternatePatientID = 2,
  /** MRG-3 Prior Patient Account Number (CX). */
  PriorPatientAccountNumber = 3,
  /** MRG-4 Prior Patient ID (CX). In 2.2 to 2.6 only. */
  PriorPatientID = 4,
  /** MRG-5 Prior Visit Number (CX). In 2.3 to 2.9 only. */
  PriorVisitNumber = 5,
  /** MRG-6 Prior Alternate Visit ID (CX). In 2.3 to 2.9 only. */
  PriorAlternateVisitID = 6,
  /** MRG-7 Prior Patient Name (XPN). In 2.3 to 2.9 only. */
  PriorPatientName = 7,
}
