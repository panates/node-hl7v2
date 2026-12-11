/**
 * Field positions of the RXR segment (Pharmacy/Treatment Route), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RXRSegment {
  /** RXR-1 Route (CWE). */
  Route = 1,
  /** RXR-2 Administration Site (CWE). */
  AdministrationSite = 2,
  /** RXR-3 Administration Device (CWE). */
  AdministrationDevice = 3,
  /** RXR-4 Administration Method (CWE). */
  AdministrationMethod = 4,
  /** RXR-5 Routing Instruction (CWE). In 2.3.1 to 2.9 only. */
  RoutingInstruction = 5,
  /** RXR-6 Administration Site Modifier (CWE). In 2.5 to 2.9 only. */
  AdministrationSiteModifier = 6,
}
