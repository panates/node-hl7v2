/**
 * Field positions of the SFT segment (Software Segment), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum SFTSegment {
  /** SFT-1 Software Vendor Organization (XON). */
  SoftwareVendorOrganization = 1,
  /** SFT-2 Software Certified Version or Release Number (ST). */
  SoftwareCertifiedVersionOrReleaseNumber = 2,
  /** SFT-3 Software Product Name (ST). */
  SoftwareProductName = 3,
  /** SFT-4 Software Binary ID (ST). */
  SoftwareBinaryID = 4,
  /** SFT-5 Software Product Information (TX). */
  SoftwareProductInformation = 5,
  /** SFT-6 Software Install Date (DTM). */
  SoftwareInstallDate = 6,
}
