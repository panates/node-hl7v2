/**
 * Field positions of the DSP segment (Display Data), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum DSPSegment {
  /** DSP-1 Set ID - DSP (SI). */
  SetID = 1,
  /** DSP-2 Display Level (SI). */
  DisplayLevel = 2,
  /** DSP-3 Data Line (TX). */
  DataLine = 3,
  /** DSP-4 Logical Break Point (ST). */
  LogicalBreakPoint = 4,
  /** DSP-5 Result ID (TX). */
  ResultID = 5,
}
