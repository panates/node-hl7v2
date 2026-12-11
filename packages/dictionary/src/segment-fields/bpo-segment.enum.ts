/**
 * Field positions of the BPO segment (Blood product order), every version together.
 * Defined in 2.5 to 2.9.
 */
export enum BPOSegment {
  /** BPO-1 Set ID - BPO (SI). */
  SetID = 1,
  /** BPO-2 BP Universal Service Identifier (CWE). */
  BPUniversalServiceIdentifier = 2,
  /** BPO-3 BP Processing Requirements (CWE). */
  BPProcessingRequirements = 3,
  /** BPO-4 BP Quantity (NM). */
  BPQuantity = 4,
  /** BPO-5 BP Amount (NM). */
  BPAmount = 5,
  /** BPO-6 BP Units (CWE). */
  BPUnits = 6,
  /** BPO-7 BP Intended Use Date/Time (DTM). */
  BPIntendedUseDateTime = 7,
  /** BPO-8 BP Intended Dispense From Location (PL). */
  BPIntendedDispenseFromLocation = 8,
  /** BPO-9 BP Intended Dispense From Address (XAD). */
  BPIntendedDispenseFromAddress = 9,
  /** BPO-10 BP Requested Dispense Date/Time (DTM). */
  BPRequestedDispenseDateTime = 10,
  /** BPO-11 BP Requested Dispense To Location (PL). */
  BPRequestedDispenseToLocation = 11,
  /** BPO-12 BP Requested Dispense To Address (XAD). */
  BPRequestedDispenseToAddress = 12,
  /** BPO-13 BP Indication for Use (CWE). */
  BPIndicationForUse = 13,
  /** BPO-14 BP Informed Consent Indicator (ID). */
  BPInformedConsentIndicator = 14,
}
