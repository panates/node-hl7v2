/**
 * Component positions of the RFR data type (Reference Range), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum RFRType {
  /** RFR-1 Numeric Range (NR). */
  NumericRange = 1,
  /** RFR-2 Administrative Sex (CWE). */
  AdministrativeSex = 2,
  /** RFR-3 Age Range (NR). */
  AgeRange = 3,
  /** RFR-4 Gestational Age Range (NR). */
  GestationalAgeRange = 4,
  /** RFR-5 Species (ST). */
  Species = 5,
  /** RFR-6 Race/subspecies (ST). */
  RaceSubspecies = 6,
  /** RFR-7 Conditions (TX). */
  Conditions = 7,
}
