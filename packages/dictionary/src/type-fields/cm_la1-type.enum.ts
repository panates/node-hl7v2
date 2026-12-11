/**
 * Component positions of the CM_LA1 data type (Location With Address Information), every version together.
 * Defined in 2.2 to 2.3.
 */
export enum CM_LA1Type {
  /** CM_LA1-1 point of care (ST) (ST). */
  PointOfCare = 1,
  /** CM_LA1-2 room (IS). */
  Room = 2,
  /** CM_LA1-3 bed (IS). In 2.3 only. */
  Bed = 3,
  /** CM_LA1-4 facility (HD) (HD). In 2.3 only. */
  Facility = 4,
  /** CM_LA1-5 location status (IS). In 2.3 only. */
  LocationStatus = 5,
  /** CM_LA1-6 person location type (IS). In 2.3 only. */
  PersonLocationType = 6,
  /** CM_LA1-7 building (IS). In 2.3 only. */
  Building = 7,
  /** CM_LA1-8 floor (ST). In 2.3 only. */
  Floor = 8,
  /** CM_LA1-9 street address (ST). In 2.3 only. */
  StreetAddress = 9,
  /** CM_LA1-10 other designation (ST). In 2.3 only. */
  OtherDesignation = 10,
  /** CM_LA1-11 city (ST). In 2.3 only. */
  City = 11,
  /** CM_LA1-12 state or province (ST). In 2.3 only. */
  StateOrProvince = 12,
  /** CM_LA1-13 zip or postal code (ST). In 2.3 only. */
  ZipOrPostalCode = 13,
  /** CM_LA1-14 country (ID). In 2.3 only. */
  Country = 14,
  /** CM_LA1-15 address type (ID). In 2.3 only. */
  AddressType = 15,
  /** CM_LA1-16 other geographic designation (ST). In 2.3 only. */
  OtherGeographicDesignation = 16,
}
