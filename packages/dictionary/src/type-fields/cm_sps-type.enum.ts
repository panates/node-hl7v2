/**
 * Component positions of the CM_SPS data type (Specimen Source), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_SPSType {
  /** CM_SPS-1 specimen source name or code (CE). */
  SpecimenSourceNameOrCode = 1,
  /** CM_SPS-2 additives (TX). */
  Additives = 2,
  /** CM_SPS-3 freetext (TX). */
  Freetext = 3,
  /** CM_SPS-4 body site (CE). */
  BodySite = 4,
  /** CM_SPS-5 site modifier (CE). */
  SiteModifier = 5,
  /** CM_SPS-6 collection modifier method code (CE). In 2.3 only. */
  CollectionModifierMethodCode = 6,
}
