/**
 * Field positions of the RQD segment (Requisition Detail), every version together.
 * Defined in 2.2 to 2.9.
 */
export enum RQDSegment {
  /** RQD-1 Requisition Line Number (SI). */
  RequisitionLineNumber = 1,
  /** RQD-2 Item Code - Internal (CWE). */
  ItemCodeInternal = 2,
  /** RQD-3 Item Code - External (CWE). */
  ItemCodeExternal = 3,
  /** RQD-4 Hospital Item Code (CWE). */
  HospitalItemCode = 4,
  /** RQD-5 Requisition Quantity (NM). */
  RequisitionQuantity = 5,
  /** RQD-6 Requisition Unit of Measure (CWE). */
  RequisitionUnitOfMeasure = 6,
  /** RQD-7 Cost Center Account Number (CX). */
  CostCenterAccountNumber = 7,
  /** RQD-8 Item Natural Account Code (CWE). */
  ItemNaturalAccountCode = 8,
  /** RQD-9 Deliver To ID (CWE). */
  DeliverToID = 9,
  /** RQD-10 Date Needed (DT). */
  DateNeeded = 10,
}
