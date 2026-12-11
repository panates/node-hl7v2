/**
 * Field positions of the APR segment (Appointment Preferences), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum APRSegment {
  /** APR-1 Time Selection Criteria (SCV). */
  TimeSelectionCriteria = 1,
  /** APR-2 Resource Selection Criteria (SCV). */
  ResourceSelectionCriteria = 2,
  /** APR-3 Location Selection Criteria (SCV). */
  LocationSelectionCriteria = 3,
  /** APR-4 Slot Spacing Criteria (NM). */
  SlotSpacingCriteria = 4,
  /** APR-5 Filler Override Criteria (SCV). */
  FillerOverrideCriteria = 5,
}
