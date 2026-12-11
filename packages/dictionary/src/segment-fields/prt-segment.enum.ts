/**
 * Field positions of the PRT segment (Participation Information), every version together.
 * Defined in 2.7 to 2.9.
 */
export enum PRTSegment {
  /** PRT-1 Participation Instance ID (EI). */
  ParticipationInstanceID = 1,
  /** PRT-2 Action Code (ID). */
  ActionCode = 2,
  /** PRT-3 Action Reason (CWE). */
  ActionReason = 3,
  /** PRT-4 Role of Participation (CWE). */
  Participation = 4,
  /** PRT-5 Person (XCN). */
  ParticipationPerson = 5,
  /** PRT-6 Person Provider Type (CWE). */
  ParticipationPersonProviderType = 6,
  /** PRT-7 Organization Unit Type (CWE). */
  ParticipantOrganizationUnitType = 7,
  /** PRT-8 Organization (XON). */
  ParticipationOrganization = 8,
  /** PRT-9 Location (PL). */
  ParticipantLocation = 9,
  /** PRT-10 Device (EI). */
  ParticipationDevice = 10,
  /** PRT-11 Begin Date/Time (arrival time) (DTM). */
  ParticipationBeginDateTime = 11,
  /** PRT-12 End Date/Time (departure time) (DTM). */
  ParticipationEndDateTime = 12,
  /** PRT-13 Qualitative Duration (CWE). */
  ParticipationQualitativeDuration = 13,
  /** PRT-14 Address (XAD). */
  ParticipationAddress = 14,
  /** PRT-15 Telecommunication Address (XTN). */
  ParticipantTelecommunicationAddress = 15,
  /** PRT-16 UDI Device Identifier (EI). In 2.8.2 to 2.9 only. */
  UDIDeviceIdentifier = 16,
  /** PRT-17 Device Manufacture Date (DTM). In 2.8.2 to 2.9 only. */
  DeviceManufactureDate = 17,
  /** PRT-18 Device Expiry Date (DTM). In 2.8.2 to 2.9 only. */
  DeviceExpiryDate = 18,
  /** PRT-19 Device Lot Number (ST). In 2.8.2 to 2.9 only. */
  DeviceLotNumber = 19,
  /** PRT-20 Device Serial Number (ST). In 2.8.2 to 2.9 only. */
  DeviceSerialNumber = 20,
  /** PRT-21 Device Donation Identification (EI). In 2.8.2 to 2.9 only. */
  DeviceDonationIdentification = 21,
  /** PRT-22 Device Type (CNE). In 2.8.2 to 2.9 only. */
  DeviceType = 22,
  /** PRT-23 Preferred Method of Contact (CWE). In 2.9 only. */
  PreferredMethodOfContact = 23,
  /** PRT-24 Contact Identifiers (PLN). In 2.9 only. */
  ContactIdentifiers = 24,
}
