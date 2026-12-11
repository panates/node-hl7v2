/**
 * Component positions of the RPT data type (Repeat Pattern), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum RPTType {
  /** RPT-1 Repeat Pattern Code (CWE). */
  RepeatPatternCode = 1,
  /** RPT-2 Calendar Alignment (ID). */
  CalendarAlignment = 2,
  /** RPT-3 Phase Range Begin Value (NM). */
  PhaseRangeBeginValue = 3,
  /** RPT-4 Phase Range End Value (NM). */
  PhaseRangeEndValue = 4,
  /** RPT-5 Period Quantity (NM). */
  PeriodQuantity = 5,
  /** RPT-6 Period Units (CWE). */
  PeriodUnits = 6,
  /** RPT-7 Institution Specified Time (ID). */
  InstitutionSpecifiedTime = 7,
  /** RPT-8 Event (ID). */
  Event = 8,
  /** RPT-9 Event Offset Quantity (NM). */
  EventOffsetQuantity = 9,
  /** RPT-10 Event Offset Units (CWE). */
  EventOffsetUnits = 10,
  /** RPT-11 General Timing Specification (GTS). */
  GeneralTimingSpecification = 11,
}
