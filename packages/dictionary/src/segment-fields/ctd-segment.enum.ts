/**
 * Field positions of the CTD segment (Contact Data), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CTDSegment {
  /** CTD-1 Contact Role (CWE). */
  ContactRole = 1,
  /** CTD-2 Contact Name (XPN). */
  ContactName = 2,
  /** CTD-3 Contact Address (XAD). */
  ContactAddress = 3,
  /** CTD-4 Contact Location (PL). */
  ContactLocation = 4,
  /** CTD-5 Contact Communication Information (XTN). */
  ContactCommunicationInformation = 5,
  /** CTD-6 Preferred Method of Contact (CWE). */
  PreferredMethodOfContact = 6,
  /** CTD-7 Contact Identifiers (PLN). */
  ContactIdentifiers = 7,
}
