/**
 * The codes of HL7 table 0008, Acknowledgment Code (MSA-1): `'AA'`, `'AE'`,
 * `'AR'` in original and enhanced mode, `'CA'`, `'CE'`, `'CR'` in enhanced
 * mode. A type only, not an enum; the codes' texts are in each dictionary's
 * table 8, read with `HL7Dictionary.tableValue(8, code)`.
 *
 * - `AA` - Original mode: Application Accept; enhanced mode: Application acknowledgment: Accept
 * - `AE` - Original mode: Application Error; enhanced mode: Application acknowledgment: Error
 * - `AR` - Original mode: Application Reject; enhanced mode: Application acknowledgment: Reject
 * - `CA` - Enhanced mode: Accept acknowledgment: Commit Accept
 * - `CE` - Enhanced mode: Accept acknowledgment: Commit Error
 * - `CR` - Enhanced mode: Accept acknowledgment: Commit Reject
 */
export type AcknowledgmentCode =
  /**
   * Original mode: Application Accept - Enhanced mode: Application acknowledgment: Accept
   */
  | 'AA'
  /**
   *  Original mode: Application Error - Enhanced mode: Application acknowledgment: Error
   */
  | 'AE'
  /**
   *  Original mode: Application Reject - Enhanced mode: Application acknowledgment: Reject
   */
  | 'AR'
  /**
   *  Enhanced mode: Accept acknowledgment: Commit Accept
   */
  | 'CA'
  /**
   *  Enhanced mode: Accept acknowledgment: Commit Error
   */
  | 'CE'
  /**
   *  Enhanced mode: Accept acknowledgment: Commit Reject
   */
  | 'CR';
