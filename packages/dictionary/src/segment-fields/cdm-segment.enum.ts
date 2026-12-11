/**
 * Field positions of the CDM segment (Charge Description Master), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CDMSegment {
  /** CDM-1 Primary Key Value - CDM (CWE). */
  PrimaryKeyValueCDM = 1,
  /** CDM-2 Charge Code Alias (CWE). */
  ChargeCodeAlias = 2,
  /** CDM-3 Charge Description Short (ST). */
  ChargeDescriptionShort = 3,
  /** CDM-4 Charge Description Long (ST). */
  ChargeDescriptionLong = 4,
  /** CDM-5 Description Override Indicator (CWE). */
  DescriptionOverrideIndicator = 5,
  /** CDM-6 Exploding Charges (CWE). */
  ExplodingCharges = 6,
  /** CDM-7 Procedure Code (CNE). */
  ProcedureCode = 7,
  /** CDM-8 Active/Inactive Flag (ID). */
  ActiveInactiveFlag = 8,
  /** CDM-9 Inventory Number (CWE). */
  InventoryNumber = 9,
  /** CDM-10 Resource Load (NM). */
  ResourceLoad = 10,
  /** CDM-11 Contract Number (CX). */
  ContractNumber = 11,
  /** CDM-12 Contract Organization (XON). */
  ContractOrganization = 12,
  /** CDM-13 Room Fee Indicator (ID). */
  RoomFeeIndicator = 13,
}
