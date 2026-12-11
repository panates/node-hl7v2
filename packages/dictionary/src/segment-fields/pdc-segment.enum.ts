/**
 * Field positions of the PDC segment (Product Detail Country), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PDCSegment {
  /** PDC-1 Manufacturer/Distributor (XON). */
  ManufacturerDistributor = 1,
  /** PDC-2 Country (CWE). */
  Country = 2,
  /** PDC-3 Brand Name (ST). */
  BrandName = 3,
  /** PDC-4 Device Family Name (ST). */
  DeviceFamilyName = 4,
  /** PDC-5 Generic Name (CWE). */
  GenericName = 5,
  /** PDC-6 Model Identifier (ST). */
  ModelIdentifier = 6,
  /** PDC-7 Catalogue Identifier (ST). */
  CatalogueIdentifier = 7,
  /** PDC-8 Other Identifier (ST). */
  OtherIdentifier = 8,
  /** PDC-9 Product Code (CWE). */
  ProductCode = 9,
  /** PDC-10 Marketing Basis (ID). */
  MarketingBasis = 10,
  /** PDC-11 Marketing Approval ID (ST). */
  MarketingApprovalID = 11,
  /** PDC-12 Labeled Shelf Life (CQ). */
  LabeledShelfLife = 12,
  /** PDC-13 Expected Shelf Life (CQ). */
  ExpectedShelfLife = 13,
  /** PDC-14 Date First Marketed (DTM). */
  DateFirstMarketed = 14,
  /** PDC-15 Date Last Marketed (DTM). */
  DateLastMarketed = 15,
}
