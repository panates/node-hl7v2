/**
 * Component positions of the OSD data type (Order Sequence Definition), every version together.
 * Defined in 2.3.1 to 2.6.
 */
export enum OSDType {
  /** OSD-1 Sequence/Results Flag (ID). */
  SequenceResultsFlag = 1,
  /** OSD-2 Placer Order Number: Entity Identifier (ST). */
  PlacerOrderNumberEntityIdentifier = 2,
  /** OSD-3 Placer Order Number: Namespace ID (IS). */
  PlacerOrderNumberNamespaceID = 3,
  /** OSD-4 Filler Order Number: Entity Identifier (ST). */
  FillerOrderNumberEntityIdentifier = 4,
  /** OSD-5 Filler Order Number: Namespace ID (IS). */
  FillerOrderNumberNamespaceID = 5,
  /** OSD-6 Sequence Condition Value (ST). */
  SequenceConditionValue = 6,
  /** OSD-7 Maximum Number of Repeats (NM). */
  MaximumNumberOfRepeats = 7,
  /** OSD-8 Placer Order Number: Universal ID (ST). */
  PlacerOrderNumberUniversalID = 8,
  /** OSD-9 Placer Order Number: Universal ID Type (ID). */
  PlacerOrderNumberUniversalIDType = 9,
  /** OSD-10 Filler Order Number: Universal ID (ST). */
  FillerOrderNumberUniversalID = 10,
  /** OSD-11 Filler Order Number: Universal ID Type (ID). */
  FillerOrderNumberUniversalIDType = 11,
}
