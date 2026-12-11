/**
 * Field positions of the PYE segment (Payee Information), every version together.
 * Defined in 2.6 to 2.9.
 */
export enum PYESegment {
  /** PYE-1 Set ID - PYE (SI). */
  SetID = 1,
  /** PYE-2 Payee Type (CWE). */
  PayeeType = 2,
  /** PYE-3 Payee Relationship to Invoice (Patient) (CWE). */
  PayeeRelationshipToInvoice = 3,
  /** PYE-4 Payee Identification List (XON). */
  PayeeIdentificationList = 4,
  /** PYE-5 Payee Person Name (XPN). */
  PayeePersonName = 5,
  /** PYE-6 Payee Address (XAD). */
  PayeeAddress = 6,
  /** PYE-7 Payment Method (CWE). */
  PaymentMethod = 7,
}
