/**
 * Component positions of the CK_PAT_ID data type, every version together.
 * Defined in 2.2.
 */
export enum CK_PAT_IDType {
  /** CK_PAT_ID-1 Patient ID (ST). */
  PatientID = 1,
  /** CK_PAT_ID-2 Check digit (NM). */
  CheckDigit = 2,
  /** CK_PAT_ID-3 Check digit scheme (ID). */
  CheckDigitScheme = 3,
  /** CK_PAT_ID-4 Facility ID (ID). */
  FacilityID = 4,
}
