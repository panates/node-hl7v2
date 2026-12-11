/**
 * Component positions of the SPS data type (Specimen Source), every version together.
 * Defined in 2.3.1 to 2.6.
 */
export enum SPSType {
  /** SPS-1 Specimen Source Name or Code (CWE). */
  SpecimenSourceNameOrCode = 1,
  /** SPS-2 Additives (CWE). */
  Additives = 2,
  /** SPS-3 Specimen Collection Method (TX). */
  SpecimenCollectionMethod = 3,
  /** SPS-4 Body Site (CWE). */
  BodySite = 4,
  /** SPS-5 Site Modifier (CWE). */
  SiteModifier = 5,
  /** SPS-6 Collection Method Modifier Code (CWE). */
  CollectionMethodModifierCode = 6,
  /** SPS-7 Specimen Role (CWE). */
  SpecimenRole = 7,
}
