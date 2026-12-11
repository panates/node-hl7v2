/**
 * Component positions of the CM_RFR data type (Reference Range), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_RFRType {
  /** CM_RFR-1 reference range (CM_RANGE). */
  ReferenceRange = 1,
  /** CM_RFR-2 sex (IS). */
  Sex = 2,
  /** CM_RFR-3 age range (CM_RANGE). */
  AgeRange = 3,
  /** CM_RFR-4 age gestation (CM_RANGE). */
  AgeGestation = 4,
  /** CM_RFR-5 species (TX). */
  Species = 5,
  /** CM_RFR-6 race/subspecies (ST). */
  RaceSubspecies = 6,
  /** CM_RFR-7 conditions (TX). */
  Conditions = 7,
}
