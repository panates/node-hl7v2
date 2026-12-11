/**
 * Component positions of the LA2 data type (Location with Address Variation 2), every version together.
 * Defined in 2.3.1 to 2.7.1.
 */
export enum LA2Type {
  /** LA2-1 Point of Care (IS). */
  PointOfCare = 1,
  /** LA2-2 Room (IS). */
  Room = 2,
  /** LA2-3 Bed (IS). */
  Bed = 3,
  /** LA2-4 Facility (HD). */
  Facility = 4,
  /** LA2-5 Location Status (IS). */
  LocationStatus = 5,
  /** LA2-6 Patient Location Type (IS). */
  PatientLocationType = 6,
  /** LA2-7 Building (IS). */
  Building = 7,
  /** LA2-8 Floor (IS). */
  Floor = 8,
  /** LA2-9 Street Address (ST). */
  StreetAddress = 9,
  /** LA2-10 Other Designation (ST). */
  OtherDesignation = 10,
  /** LA2-11 City (ST). */
  City = 11,
  /** LA2-12 State or Province (ST). */
  StateOrProvince = 12,
  /** LA2-13 Zip or Postal Code (ST). */
  ZipOrPostalCode = 13,
  /** LA2-14 Country (ID). */
  Country = 14,
  /** LA2-15 Address Type (ID). */
  AddressType = 15,
  /** LA2-16 Other Geographic Designation (ST). */
  OtherGeographicDesignation = 16,
}
