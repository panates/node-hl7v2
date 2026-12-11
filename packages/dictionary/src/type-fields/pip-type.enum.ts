/**
 * Component positions of the PIP data type (Practitioner Institutional Privileges), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum PIPType {
  /** PIP-1 Privilege (CWE). */
  Privilege = 1,
  /** PIP-2 Privilege Class (CWE). */
  PrivilegeClass = 2,
  /** PIP-3 Expiration Date (DT). */
  ExpirationDate = 3,
  /** PIP-4 Activation Date (DT). */
  ActivationDate = 4,
  /** PIP-5 Facility (EI). */
  Facility = 5,
}
