/**
 * Field positions of the CER segment (Certificate Detail), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum CERSegment {
  /** CER-1 Set ID - CER (SI). */
  SetID = 1,
  /** CER-2 Serial Number (ST). */
  SerialNumber = 2,
  /** CER-3 Version (ST). */
  Version = 3,
  /** CER-4 Granting Authority (XON). */
  GrantingAuthority = 4,
  /** CER-5 Issuing Authority (XCN). */
  IssuingAuthority = 5,
  /** CER-6 Signature (ED). */
  Signature = 6,
  /** CER-7 Granting Country (ID). */
  GrantingCountry = 7,
  /** CER-8 Granting State/Province (CWE). */
  GrantingStateProvince = 8,
  /** CER-9 Granting County/Parish (CWE). */
  GrantingCountyParish = 9,
  /** CER-10 Certificate Type (CWE). */
  CertificateType = 10,
  /** CER-11 Certificate Domain (CWE). */
  CertificateDomain = 11,
  /** CER-12 Subject ID (EI). */
  SubjectID = 12,
  /** CER-13 Subject Name (ST). */
  SubjectName = 13,
  /** CER-14 Subject Directory Attribute Extension (CWE). */
  SubjectDirectoryAttributeExtension = 14,
  /** CER-15 Subject Public Key Info (CWE). */
  SubjectPublicKeyInfo = 15,
  /** CER-16 Authority Key Identifier (CWE). */
  AuthorityKeyIdentifier = 16,
  /** CER-17 Basic Constraint (ID). */
  BasicConstraint = 17,
  /** CER-18 CRL Distribution Point (CWE). */
  CRLDistributionPoint = 18,
  /** CER-19 Jurisdiction Country (ID). */
  JurisdictionCountry = 19,
  /** CER-20 Jurisdiction State/Province (CWE). */
  JurisdictionStateProvince = 20,
  /** CER-21 Jurisdiction County/Parish (CWE). */
  JurisdictionCountyParish = 21,
  /** CER-22 Jurisdiction Breadth (CWE). */
  JurisdictionBreadth = 22,
  /** CER-23 Granting Date (DTM). */
  GrantingDate = 23,
  /** CER-24 Issuing Date (DTM). */
  IssuingDate = 24,
  /** CER-25 Activation Date (DTM). */
  ActivationDate = 25,
  /** CER-26 Inactivation Date (DTM). */
  InactivationDate = 26,
  /** CER-27 Expiration Date (DTM). */
  ExpirationDate = 27,
  /** CER-28 Renewal Date (DTM). */
  RenewalDate = 28,
  /** CER-29 Revocation Date (DTM). */
  RevocationDate = 29,
  /** CER-30 Revocation Reason Code (CWE). */
  RevocationReasonCode = 30,
  /** CER-31 Certificate Status Code (CWE). */
  CertificateStatusCode = 31,
}
