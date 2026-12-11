/**
 * Field positions of the PRC segment (Pricing), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum PRCSegment {
  /** PRC-1 Primary Key Value - PRC (CWE). */
  PrimaryKeyValuePRC = 1,
  /** PRC-2 Facility ID - PRC (CWE). */
  FacilityIDPRC = 2,
  /** PRC-3 Department (CWE). */
  Department = 3,
  /** PRC-4 Valid Patient Classes (CWE). */
  ValidPatientClasses = 4,
  /** PRC-5 Price (CP). */
  Price = 5,
  /** PRC-6 Formula (ST). */
  Formula = 6,
  /** PRC-7 Minimum Quantity (NM). */
  MinimumQuantity = 7,
  /** PRC-8 Maximum Quantity (NM). */
  MaximumQuantity = 8,
  /** PRC-9 Minimum Price (MO). */
  MinimumPrice = 9,
  /** PRC-10 Maximum Price (MO). */
  MaximumPrice = 10,
  /** PRC-11 Effective Start Date (DTM). */
  EffectiveStartDate = 11,
  /** PRC-12 Effective End Date (DTM). */
  EffectiveEndDate = 12,
  /** PRC-13 Price Override Flag (CWE). */
  PriceOverrideFlag = 13,
  /** PRC-14 Billing Category (CWE). */
  BillingCategory = 14,
  /** PRC-15 Chargeable Flag (ID). */
  ChargeableFlag = 15,
  /** PRC-16 Active/Inactive Flag (ID). */
  ActiveInactiveFlag = 16,
  /** PRC-17 Cost (MO). */
  Cost = 17,
  /** PRC-18 Charge on Indicator (CWE). */
  ChargeOnIndicator = 18,
}
