/**
 * Field positions of the PRA segment (Practitioner Detail), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum PRASegment {
  /** PRA-1 Primary Key Value - PRA (CWE). */
  PrimaryKeyValuePRA = 1,
  /** PRA-2 Practitioner Group (CWE). */
  PractitionerGroup = 2,
  /** PRA-3 Practitioner Category (CWE). */
  PractitionerCategory = 3,
  /** PRA-4 Provider Billing (ID). */
  ProviderBilling = 4,
  /** PRA-5 Specialty (SPD). */
  Specialty = 5,
  /** PRA-6 Practitioner ID Numbers (PLN). */
  PractitionerIDNumbers = 6,
  /** PRA-7 Privileges (PIP). */
  Privileges = 7,
  /** PRA-8 Date Entered Practice (DT). In 2.3.1 to 2.9 only. */
  DateEnteredPractice = 8,
  /** PRA-9 Institution (CWE). In 2.4 to 2.9 only. */
  Institution = 9,
  /** PRA-10 Date Left Practice (DT). In 2.4 to 2.9 only. */
  DateLeftPractice = 10,
  /** PRA-11 Government Reimbursement Billing Eligibility (CWE). In 2.4 to 2.9 only. */
  GovernmentReimbursementBillingEligibility = 11,
  /** PRA-12 Set ID - PRA (SI). In 2.4 to 2.9 only. */
  SetID = 12,
}
