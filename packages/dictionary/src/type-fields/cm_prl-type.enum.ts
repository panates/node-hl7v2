/**
 * Component positions of the CM_PRL data type (Parent Result Link), every version together.
 * Defined in 2.3.
 */
export enum CM_PRLType {
  /** CM_PRL-1 OBX-3 observation identifier of parent result (CE). */
  OBX3ObservationIdentifierOfParentResult = 1,
  /** CM_PRL-2 OBX-4 sub-ID of parent result (ST). */
  OBX4SubIDOfParentResult = 2,
  /** CM_PRL-3 part of OBX-5 observation result from parent (TX). */
  PartOfOBX5ObservationResultFromParent = 3,
}
