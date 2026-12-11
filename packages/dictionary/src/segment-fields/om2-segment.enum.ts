/**
 * Field positions of the OM2 segment (Numeric Observation), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum OM2Segment {
  /** OM2-1 Sequence Number - Test/Observation Master File (NM). */
  SequenceNumberTestObservationMasterFile = 1,
  /** OM2-2 Units of Measure (CWE). */
  UnitsOfMeasure = 2,
  /** OM2-3 Range of Decimal Precision (NM). */
  RangeOfDecimalPrecision = 3,
  /** OM2-4 Corresponding SI Units of Measure (CWE). */
  CorrespondingSIUnitsOfMeasure = 4,
  /** OM2-5 SI Conversion Factor (TX). */
  SIConversionFactor = 5,
  /** OM2-6 Reference (Normal) Range for Ordinal and Continuous Observations (RFR). */
  ReferenceNormalRangeForOrdinalAndContinuousObservations = 6,
  /** OM2-7 Critical Range for Ordinal and Continuous Observations (RFR). */
  CriticalRangeForOrdinalAndContinuousObservations = 7,
  /** OM2-8 Absolute Range for Ordinal and Continuous Observations (RFR). */
  AbsoluteRangeForOrdinalAndContinuousObservations = 8,
  /** OM2-9 Delta Check Criteria (DLT). */
  DeltaCheckCriteria = 9,
  /** OM2-10 Minimum Meaningful Increments (NM). */
  MinimumMeaningfulIncrements = 10,
  /** OM2-11 Minimum Meaningful Increments (NM). In 2.2 only. */
  MinimumMeaningfulIncrements2 = 11,
}
