/**
 * Field positions of the SHP segment (Shipment), every version together.
 * Defined in 2.7 to 2.9.
 */
export enum SHPSegment {
  /** SHP-1 Shipment ID (EI). */
  ShipmentID = 1,
  /** SHP-2 Internal Shipment ID (EI). */
  InternalShipmentID = 2,
  /** SHP-3 Shipment Status (CWE). */
  ShipmentStatus = 3,
  /** SHP-4 Shipment Status Date/Time (DTM). */
  ShipmentStatusDateTime = 4,
  /** SHP-5 Shipment Status Reason (TX). */
  ShipmentStatusReason = 5,
  /** SHP-6 Shipment Priority (CWE). */
  ShipmentPriority = 6,
  /** SHP-7 Shipment Confidentiality (CWE). */
  ShipmentConfidentiality = 7,
  /** SHP-8 Number of Packages in Shipment (NM). */
  NumberOfPackagesInShipment = 8,
  /** SHP-9 Shipment Condition (CWE). */
  ShipmentCondition = 9,
  /** SHP-10 Shipment Handling Code (CWE). */
  ShipmentHandlingCode = 10,
  /** SHP-11 Shipment Risk Code (CWE). */
  ShipmentRiskCode = 11,
  /** SHP-12 Action Code (ID). In 2.9 only. */
  ActionCode = 12,
}
