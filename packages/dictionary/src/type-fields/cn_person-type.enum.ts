/**
 * Component positions of the CN_PERSON data type (Person), every version together.
 * Defined in 2.2.
 */
export enum CN_PERSONType {
  /** CN_PERSON-1 ID number (ID). */
  IDNumber = 1,
  /** CN_PERSON-2 familiy name (ST). */
  FamilyName = 2,
  /** CN_PERSON-3 given name (ST). */
  GivenName = 3,
  /** CN_PERSON-4 middle initial or name (ST). */
  MiddleInitialOrName = 4,
  /** CN_PERSON-5 suffix (e.g. JR or III) (ST). */
  Suffix = 5,
  /** CN_PERSON-6 prefix (e.g. DR) (ST). */
  Prefix = 6,
  /** CN_PERSON-7 degree (e.g. MD) (ST). */
  Degree = 7,
  /** CN_PERSON-8 source table id (ID). */
  SourceTableId = 8,
}
