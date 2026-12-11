/**
 * Field positions of the SID segment (Substance Identifier), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum SIDSegment {
  /** SID-1 Application/Method Identifier (CWE). */
  ApplicationMethodIdentifier = 1,
  /** SID-2 Substance Lot Number (ST). */
  SubstanceLotNumber = 2,
  /** SID-3 Substance Container Identifier (ST). */
  SubstanceContainerIdentifier = 3,
  /** SID-4 Substance Manufacturer Identifier (CWE). */
  SubstanceManufacturerIdentifier = 4,
}
