/**
 * Field positions of the LCH segment (Location Characteristic), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum LCHSegment {
  /** LCH-1 Primary Key Value - LCH (PL). */
  PrimaryKeyValueLCH = 1,
  /** LCH-2 Segment Action Code (ID). */
  SegmentActionCode = 2,
  /** LCH-3 Segment Unique Key (EI). */
  SegmentUniqueKey = 3,
  /** LCH-4 Location Characteristic ID (CWE). */
  LocationCharacteristicID = 4,
  /** LCH-5 Location Characteristic Value - LCH (CWE). */
  LocationCharacteristicValueLCH = 5,
}
