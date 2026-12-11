/**
 * Field positions of the RGS segment (Resource Group), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum RGSSegment {
  /** RGS-1 Set ID - RGS (SI). */
  SetID = 1,
  /** RGS-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** RGS-3 Resource Group ID (CWE). */
  ResourceGroupID = 3,
}
