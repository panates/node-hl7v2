/**
 * Field positions of the ISD segment (Interaction Status Detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum ISDSegment {
  /** ISD-1 Reference Interaction Number (NM). */
  ReferenceInteractionNumber = 1,
  /** ISD-2 Interaction Type Identifier (CWE). */
  InteractionTypeIdentifier = 2,
  /** ISD-3 Interaction Active State (CWE). */
  InteractionActiveState = 3,
}
