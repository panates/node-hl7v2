/**
 * Component positions of the CM_NDL data type (Observing Practitioner), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_NDLType {
  /** CM_NDL-1 name (CN). */
  OPName = 1,
  /** CM_NDL-2 start date/time (TS). */
  StartDateTime = 2,
  /** CM_NDL-3 end date/time (TS). */
  EndDateTime = 3,
  /** CM_NDL-4 point of care (IS) (IS). */
  PointOfCare = 4,
  /** CM_NDL-5 room (IS). In 2.3 only. */
  Room = 5,
  /** CM_NDL-6 bed (IS). In 2.3 only. */
  Bed = 6,
  /** CM_NDL-7 facility (HD) (HD). In 2.3 only. */
  Facility = 7,
  /** CM_NDL-8 location status (IS). In 2.3 only. */
  LocationStatus = 8,
  /** CM_NDL-9 person location type (IS). In 2.3 only. */
  PersonLocationType = 9,
  /** CM_NDL-10 building (IS). In 2.3 only. */
  Building = 10,
  /** CM_NDL-11 floor (ST). In 2.3 only. */
  Floor = 11,
}
