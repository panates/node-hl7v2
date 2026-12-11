/**
 * Component positions of the RP data type (Reference Pointer), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum RPType {
  /** RP-1 Pointer (ST). */
  Pointer = 1,
  /** RP-2 Application ID (HD). */
  ApplicationID = 2,
  /** RP-3 Type of Data (ID). */
  TypeOfData = 3,
  /** RP-4 Subtype (ID). */
  Subtype = 4,
}
