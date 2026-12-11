/**
 * Field positions of the RQ1 segment (Requisition Detail-1), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RQ1Segment {
  /** RQ1-1 Anticipated Price (ST). */
  AnticipatedPrice = 1,
  /** RQ1-2 Manufacturer Identifier (CWE). */
  ManufacturerIdentifier = 2,
  /** RQ1-3 Manufacturer's Catalog (ST). */
  ManufacturerSCatalog = 3,
  /** RQ1-4 Vendor ID (CWE). */
  VendorID = 4,
  /** RQ1-5 Vendor Catalog (ST). */
  VendorCatalog = 5,
  /** RQ1-6 Taxable (ID). */
  Taxable = 6,
  /** RQ1-7 Substitute Allowed (ID). */
  SubstituteAllowed = 7,
}
