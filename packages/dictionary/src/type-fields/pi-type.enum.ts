/**
 * Component positions of the PI data type (Person Identifier), every version together.
 * Defined in 2.3.1 to 2.4.
 */
export enum PIType {
  /** PI-1 ID number (ST) (ST). */
  IDNumber = 1,
  /** PI-2 type of ID number (IS) (IS). */
  TypeOfIDNumber = 2,
  /** PI-3 other qualifying info (ST). */
  OtherQualifyingInfo = 3,
}
