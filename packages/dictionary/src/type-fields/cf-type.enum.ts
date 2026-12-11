/**
 * Component positions of the CF data type (Coded Element with Formatted Values), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CFType {
  /** CF-1 Identifier (ST). */
  Identifier = 1,
  /** CF-2 Formatted Text (FT). */
  FormattedText = 2,
  /** CF-3 Name of Coding System (ID). */
  NameOfCodingSystem = 3,
  /** CF-4 Alternate Identifier (ST). */
  AlternateIdentifier = 4,
  /** CF-5 Alternate Formatted Text (FT). */
  AlternateFormattedText = 5,
  /** CF-6 Name of Alternate Coding System (ID). */
  NameOfAlternateCodingSystem = 6,
  /** CF-7 Coding System Version ID (ST). In 2.7 to 2.9 only. */
  CodingSystemVersionID = 7,
  /** CF-8 Alternate Coding System Version ID (ST). In 2.7 to 2.9 only. */
  AlternateCodingSystemVersionID = 8,
  /** CF-9 Original Text (ST). In 2.7 to 2.9 only. */
  OriginalText = 9,
  /** CF-10 Second Alternate Identifier (ST). In 2.7 to 2.9 only. */
  SecondAlternateIdentifier = 10,
  /** CF-11 Second Alternate Formatted Text (FT). In 2.7 to 2.9 only. */
  SecondAlternateFormattedText = 11,
  /** CF-12 Name of Second Alternate Coding System (ID). In 2.7 to 2.9 only. */
  NameOfSecondAlternateCodingSystem = 12,
  /** CF-13 Second Alternate Coding System Version ID (ST). In 2.7 to 2.9 only. */
  SecondAlternateCodingSystemVersionID = 13,
  /** CF-14 Coding System OID (ST). In 2.7 to 2.9 only. */
  CodingSystemOID = 14,
  /** CF-15 Value Set OID (ST). In 2.7 to 2.9 only. */
  ValueSetOID = 15,
  /** CF-16 Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  ValueSetVersionID = 16,
  /** CF-17 Alternate Coding System OID (ST). In 2.7 to 2.9 only. */
  AlternateCodingSystemOID = 17,
  /** CF-18 Alternate Value Set OID (ST). In 2.7 to 2.9 only. */
  AlternateValueSetOID = 18,
  /** CF-19 Alternate Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  AlternateValueSetVersionID = 19,
  /** CF-20 Second Alternate Coding System OID (ST). In 2.7 to 2.9 only. */
  SecondAlternateCodingSystemOID = 20,
  /** CF-21 Second Alternate Value Set OID (ST). In 2.7 to 2.9 only. */
  SecondAlternateValueSetOID = 21,
  /** CF-22 Second Alternate Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  SecondAlternateValueSetVersionID = 22,
}
