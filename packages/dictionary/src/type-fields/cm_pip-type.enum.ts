/**
 * Component positions of the CM_PIP data type (Privileges), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_PIPType {
  /** CM_PIP-1 privilege (CE). */
  Privilege = 1,
  /** CM_PIP-2 privilege class (CE). */
  PrivilegeClass = 2,
  /** CM_PIP-3 expiration date (DT). */
  ExpirationDate = 3,
  /** CM_PIP-4 activation date (DT). */
  ActivationDate = 4,
}
