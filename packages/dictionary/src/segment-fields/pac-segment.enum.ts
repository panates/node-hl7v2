/**
 * Field positions of the PAC segment (Shipment Package), every version together.
 * Defined in 2.7 to 2.9.
 */
export enum PACSegment {
  /** PAC-1 Set Id - PAC (SI). */
  SetID = 1,
  /** PAC-2 Package ID (EI). */
  PackageID = 2,
  /** PAC-3 Parent Package ID (EI). */
  ParentPackageID = 3,
  /** PAC-4 Position in Parent Package (NA). */
  PositionInParentPackage = 4,
  /** PAC-5 Package Type (CWE). */
  PackageType = 5,
  /** PAC-6 Package Condition (CWE). */
  PackageCondition = 6,
  /** PAC-7 Package Handling Code (CWE). */
  PackageHandlingCode = 7,
  /** PAC-8 Package Risk Code (CWE). */
  PackageRiskCode = 8,
  /** PAC-9 Action Code (ID). In 2.9 only. */
  ActionCode = 9,
}
