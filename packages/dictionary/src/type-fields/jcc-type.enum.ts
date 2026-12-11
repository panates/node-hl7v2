/**
 * Component positions of the JCC data type (Job Code/Class), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum JCCType {
  /** JCC-1 Job Code (CWE). */
  JobCode = 1,
  /** JCC-2 Job Class (CWE). */
  JobClass = 2,
  /** JCC-3 Job Description Text (TX). In 2.5 to 2.9 only. */
  JobDescriptionText = 3,
}
