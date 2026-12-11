/**
 * Component positions of the FN data type (Family Name), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum FNType {
  /** FN-1 Surname (ST). */
  Surname = 1,
  /** FN-2 Own Surname Prefix (ST). */
  OwnSurnamePrefix = 2,
  /** FN-3 Own Surname (ST). In 2.4 to 2.9 only. */
  OwnSurname = 3,
  /** FN-4 Surname Prefix from Partner/Spouse (ST). In 2.4 to 2.9 only. */
  SurnamePrefixFromPartnerSpouse = 4,
  /** FN-5 Surname from Partner/Spouse (ST). In 2.4 to 2.9 only. */
  SurnameFromPartnerSpouse = 5,
}
