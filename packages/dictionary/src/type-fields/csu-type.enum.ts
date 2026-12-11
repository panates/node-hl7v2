/**
 * Component positions of the CSU data type (Channel Sensitivity and Units), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum CSUType {
  /** CSU-1 Channel Sensitivity (NM). */
  ChannelSensitivity = 1,
  /** CSU-2 Unit of Measure Identifier (ST). */
  UnitOfMeasureIdentifier = 2,
  /** CSU-3 Unit of Measure Description (ST). */
  UnitOfMeasureDescription = 3,
  /** CSU-4 Unit of Measure Coding System (ID). */
  UnitOfMeasureCodingSystem = 4,
  /** CSU-5 Alternate Unit of Measure Identifier (ST). */
  AlternateUnitOfMeasureIdentifier = 5,
  /** CSU-6 Alternate Unit of Measure Description (ST). */
  AlternateUnitOfMeasureDescription = 6,
  /** CSU-7 Alternate Unit of Measure Coding System (ID). */
  AlternateUnitOfMeasureCodingSystem = 7,
  /** CSU-8 Unit of Measure Coding System Version ID (ST). In 2.7 to 2.9 only. */
  UnitOfMeasureCodingSystemVersionID = 8,
  /** CSU-9 Alternate Unit of Measure Coding System Version ID (ST). In 2.7 to 2.9 only. */
  AlternateUnitOfMeasureCodingSystemVersionID = 9,
  /** CSU-10 Original Text (ST). In 2.7 to 2.9 only. */
  OriginalText = 10,
  /** CSU-11 Second Alternate Unit of Measure Identifier (ST). In 2.7 to 2.9 only. */
  SecondAlternateUnitOfMeasureIdentifier = 11,
  /** CSU-12 Second Alternate Unit of Measure Text (ST). In 2.7 to 2.9 only. */
  SecondAlternateUnitOfMeasureText = 12,
  /** CSU-13 Name of Second Alternate Unit of Measure Coding Sy (ID). In 2.7 to 2.9 only. */
  NameOfSecondAlternateUnitOfMeasureCodingSystem = 13,
  /** CSU-14 Second Alternate Unit of Measure Coding System Ver (ST). In 2.7 to 2.9 only. */
  SecondAlternateUnitOfMeasureCodingSystemVersionID = 14,
  /** CSU-15 Unit of Measure Coding System OID (ST). In 2.7 to 2.9 only. */
  UnitOfMeasureCodingSystemOID = 15,
  /** CSU-16 Unit of Measure Value Set OID (ST). In 2.7 to 2.9 only. */
  UnitOfMeasureValueSetOID = 16,
  /** CSU-17 Unit of Measure Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  UnitOfMeasureValueSetVersionID = 17,
  /** CSU-18 Alternate Unit of Measure Coding System OID (ST). In 2.7 to 2.9 only. */
  AlternateUnitOfMeasureCodingSystemOID = 18,
  /** CSU-19 Alternate Unit of Measure Value Set OID (ST). In 2.7 to 2.9 only. */
  AlternateUnitOfMeasureValueSetOID = 19,
  /** CSU-20 Alternate Unit of Measure Value Set Version ID (DTM). In 2.7 to 2.9 only. */
  AlternateUnitOfMeasureValueSetVersionID = 20,
  /** CSU-21 Second Alternate Unit of Measure Coding System OID (ST). In 2.7 to 2.9 only. */
  AlternateUnitOfMeasureCodingSystemOID2 = 21,
  /** CSU-22 Second Alternate Unit of Measure Value Set OID (ST). In 2.7 to 2.9 only. */
  AlternateUnitOfMeasureValueSetOID2 = 22,
  /** CSU-23 Second Alternate Unit of Measure Value Set Vers.ID (ST). In 2.7 to 2.9 only. */
  AlternateUnitOfMeasureValueSetVersionID2 = 23,
}
