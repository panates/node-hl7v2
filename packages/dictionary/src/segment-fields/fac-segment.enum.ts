/**
 * Field positions of the FAC segment (Facility), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum FACSegment {
  /** FAC-1 Facility ID-FAC (EI). */
  FacilityIDFAC = 1,
  /** FAC-2 Facility Type (ID). */
  FacilityType = 2,
  /** FAC-3 Facility Address (XAD). */
  FacilityAddress = 3,
  /** FAC-4 Facility Telecommunication (XTN). */
  FacilityTelecommunication = 4,
  /** FAC-5 Contact Person (XCN). */
  ContactPerson = 5,
  /** FAC-6 Contact Title (ST). */
  ContactTitle = 6,
  /** FAC-7 Contact Address (XAD). */
  ContactAddress = 7,
  /** FAC-8 Contact Telecommunication (XTN). */
  ContactTelecommunication = 8,
  /** FAC-9 Signature Authority (XCN). */
  SignatureAuthority = 9,
  /** FAC-10 Signature Authority Title (ST). */
  SignatureAuthorityTitle = 10,
  /** FAC-11 Signature Authority Address (XAD). */
  SignatureAuthorityAddress = 11,
  /** FAC-12 Signature Authority Telecommunication (XTN). */
  SignatureAuthorityTelecommunication = 12,
}
