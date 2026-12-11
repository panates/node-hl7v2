/**
 * Field positions of the QRD segment (Original-Style Query Definition), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum QRDSegment {
  /** QRD-1 Query Date/Time (DTM). In 2.1 to 2.6 only. */
  QueryDateTime = 1,
  /** QRD-2 Query Format Code (ID). In 2.1 to 2.6 only. */
  QueryFormatCode = 2,
  /** QRD-3 Query Priority (ID). In 2.1 to 2.6 only. */
  QueryPriority = 3,
  /** QRD-4 Query ID (ST). In 2.1 to 2.6 only. */
  QueryID = 4,
  /** QRD-5 Deferred Response Type (ID). In 2.1 to 2.6 only. */
  DeferredResponseType = 5,
  /** QRD-6 Deferred Response Date/Time (DTM). In 2.1 to 2.6 only. */
  DeferredResponseDateTime = 6,
  /** QRD-7 Quantity Limited Request (CQ). In 2.1 to 2.6 only. */
  QuantityLimitedRequest = 7,
  /** QRD-8 Who Subject Filter (XCN). In 2.1 to 2.6 only. */
  WhoSubjectFilter = 8,
  /** QRD-9 What Subject Filter (CWE). In 2.1 to 2.6 only. */
  WhatSubjectFilter = 9,
  /** QRD-10 What Department Data Code (CWE). In 2.1 to 2.6 only. */
  WhatDepartmentDataCode = 10,
  /** QRD-11 What Data Code Value Qual. (VR). In 2.1 to 2.6 only. */
  WhatDataCodeValueQual = 11,
  /** QRD-12 Query Results Level (ID). In 2.1 to 2.6 only. */
  QueryResultsLevel = 12,
}
