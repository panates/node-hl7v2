/**
 * Field positions of the QAK segment (Query Acknowledgment), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum QAKSegment {
  /** QAK-1 Query Tag (ST). */
  QueryTag = 1,
  /** QAK-2 Query Response Status (ID). */
  QueryResponseStatus = 2,
  /** QAK-3 Message Query Name (CWE). In 2.4 to 2.9 only. */
  MessageQueryName = 3,
  /** QAK-4 Hit Count Total (NM). In 2.4 to 2.9 only. */
  HitCountTotal = 4,
  /** QAK-5 This payload (NM). In 2.4 to 2.9 only. */
  ThisPayload = 5,
  /** QAK-6 Hits remaining (NM). In 2.4 to 2.9 only. */
  HitsRemaining = 6,
}
