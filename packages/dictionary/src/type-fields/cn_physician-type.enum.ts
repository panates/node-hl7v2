/**
 * Component positions of the CN_PHYSICIAN data type, every version together.
 * Defined in 2.2.
 */
export enum CN_PHYSICIANType {
  /** CN_PHYSICIAN-1 physician ID (ID). */
  PhysicianID = 1,
  /** CN_PHYSICIAN-2 familiy name (ST). */
  FamiliyName = 2,
  /** CN_PHYSICIAN-3 given name (ST). */
  GivenName = 3,
  /** CN_PHYSICIAN-4 middle initial or name (ST). */
  MiddleInitialOrName = 4,
  /** CN_PHYSICIAN-5 suffix (e.g. JR or III) (ST). */
  SuffixEGJROrIII = 5,
  /** CN_PHYSICIAN-6 prefix (e.g. DR) (ST). */
  PrefixEGDR = 6,
  /** CN_PHYSICIAN-7 degree (e.g. MD) (ST). */
  DegreeEGMD = 7,
  /** CN_PHYSICIAN-8 source table id (ID). */
  SourceTableId = 8,
  /** CN_PHYSICIAN-9 Adresse (AD). */
  Adresse = 9,
  /** CN_PHYSICIAN-10 Telefon (TN). */
  Telefon = 10,
  /** CN_PHYSICIAN-11 Faxnummer (TN). */
  Faxnummer = 11,
  /** CN_PHYSICIAN-12 Online-Nummer (TN). */
  OnlineNummer = 12,
  /** CN_PHYSICIAN-13 E-Mail (ST). */
  EMail = 13,
}
