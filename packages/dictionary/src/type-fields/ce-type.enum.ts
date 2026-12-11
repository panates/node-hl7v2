/**
 * Component positions of the CE data type (Coded Element), every version together.
 * Defined in 2.1 to 2.5.1.
 */
export enum CEType {
  /** CE-1 Identifier (ST). */
  Identifier = 1,
  /** CE-2 Text (ST). */
  Text = 2,
  /** CE-3 Name of Coding System (ID). */
  NameOfCodingSystem = 3,
  /** CE-4 Alternate Identifier (ST). */
  AlternateIdentifier = 4,
  /** CE-5 Alternate Text (ST). */
  AlternateText = 5,
  /** CE-6 Name of Alternate Coding System (ID). */
  NameOfAlternateCodingSystem = 6,
}
