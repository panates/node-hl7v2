/**
 * Component positions of the CM_PAT_ID data type (Patient ID), every version together.
 * Defined in 2.2.
 */
export enum CM_PAT_IDType {
  /** CM_PAT_ID-1 Patient ID (ST). */
  IDNumber = 1,
  /** CM_PAT_ID-2 Check digit (NM). */
  CheckDigit = 2,
  /** CM_PAT_ID-3 Check digit scheme (ID). */
  CheckDigitScheme = 3,
  /** CM_PAT_ID-4 Facility ID (ID). */
  FacilityID = 4,
  /** CM_PAT_ID-5 type (ID). */
  Type = 5,
}
