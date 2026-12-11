/**
 * Component positions of the CNE data type (Coded with No Exceptions), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum CNEType {
  /** CNE-1 Identifier (ST). */
  Identifier = 1,
  /** CNE-2 Text (ST). */
  Text = 2,
  /** CNE-3 Name of Coding System (ID). */
  NameOfCodingSystem = 3,
  /** CNE-4 Alternate Identifier (ST). */
  AlternateIdentifier = 4,
  /** CNE-5 Alternate Text (ST). */
  AlternateText = 5,
  /** CNE-6 Name of Alternate Coding System (ID). */
  NameOfAlternateCodingSystem = 6,
  /** CNE-7 Coding System Version ID (ST). */
  CodingSystemVersionID = 7,
  /** CNE-8 Alternate Coding System Version ID (ST). */
  AlternateCodingSystemVersionID = 8,
  /** CNE-9 Original Text (ST). */
  OriginalText = 9,
  /** CNE-10 Second Alternate Identifier (ST). In 2.7 to 2.9 only. */
  SecondAlternateIdentifier = 10,
  /** CNE-11 Second Alternate Text (ST). In 2.7 to 2.9 only. */
  SecondAlternateText = 11,
  /** CNE-12 Name of Second Alternate Coding System (ID). In 2.7 to 2.9 only. */
  NameOfSecondAlternateCodingSystem = 12,
  /** CNE-13 Second Alternate Coding System Version ID (ST). In 2.7 to 2.9 only. */
  SecondAlternateCodingSystemVersionID = 13,
  /** CNE-14 Coding System OID (ST). In 2.7 to 2.9 only. */
  CodingSystemOID = 14,
  /** CNE-15 Value Set OID (ST). In 2.7 to 2.9 only. */
  ValueSetOID = 15,
  /** CNE-16 Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  ValueSetVersionID = 16,
  /** CNE-17 Alternate Coding System OID (ST). In 2.7 to 2.9 only. */
  AlternateCodingSystemOID = 17,
  /** CNE-18 Alternate Value Set OID (ST). In 2.7 to 2.9 only. */
  AlternateValueSetOID = 18,
  /** CNE-19 Alternate Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  AlternateValueSetVersionID = 19,
  /** CNE-20 Second Alternate Coding System OID (ST). In 2.7 to 2.9 only. */
  SecondAlternateCodingSystemOID = 20,
  /** CNE-21 Second Alternate Value Set OID (ST). In 2.7 to 2.9 only. */
  SecondAlternateValueSetOID = 21,
  /** CNE-22 Second Alternate Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  SecondAlternateValueSetVersionID = 22,
}
