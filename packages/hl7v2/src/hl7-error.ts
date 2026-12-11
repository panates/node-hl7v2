/**
 * HL7 table 0357, message error condition codes, with their texts. ERR carries
 * the code; older versions also write the text beside it.
 */
export const HL7_ERROR_CODES: Record<number, string> = {
  0: 'Message accepted',
  100: 'Segment sequence error',
  101: 'Required field missing',
  102: 'Data type error',
  103: 'Table value not found',
  104: 'Value too long',
  200: 'Unsupported message type',
  201: 'Unsupported event code',
  202: 'Unsupported processing id',
  203: 'Unsupported version id',
  204: 'Unknown key identifier',
  205: 'Duplicate key identifier',
  206: 'Application record locked',
  207: 'Application internal error',
};

/**
 * An error with an HL7 error code (table 0357) and a location in the message.
 * Parsing throws it and validation returns it; `HL7Message.createNak()` and
 * `HL7Message.addError()` write it to MSA and ERR.
 *
 * @example
 * ```ts
 * const error = new HL7Error('Unknown patient', {
 *   hl7ErrorCode: 204,
 *   appErrorCode: 'P01',
 *   segmentType: 'PID',
 *   fieldPosition: 3,
 * });
 * ```
 */
export class HL7Error extends Error {
  /** The HL7 error code, from table 0357 (see `HL7_ERROR_CODES`). */
  hl7ErrorCode?: number;
  /**
   * The acknowledgment code a NAK for this error carries. It overrides the
   * choice `HL7Message.createNak()` makes from the error code.
   */
  ackCode?: 'AE' | 'AR';
  /** Error, warning or information. Default `'E'`. Written to ERR-4. */
  severity?: 'E' | 'W' | 'I' = 'E';
  /** The application's own error code, written to ERR-5. */
  appErrorCode?: string;
  /** The line of the input where parsing failed, from 1. */
  line?: number;
  /** The ID of the segment the error is in. */
  segmentType?: string;
  /** The segment's occurrence among the message's segments of its type, from 1 (ERL-2) */
  segmentSequence?: number;
  /** The field position, from 1. */
  fieldPosition?: number;
  /** The component position, from 1. */
  componentPosition?: number;
  /** The sub-component position, from 1. */
  subComponentPosition?: number;
  /** The field repetition, from 0. ERL-4 gets it counted from 1. */
  repetitionIndex?: number;

  /**
   * Creates the error. `ackCode`, `severity`, `appErrorCode` and `segmentType`
   * are set only when they are truthy. `hl7ErrorCode`, `line` and the position
   * properties are set whenever they are not `null` or `undefined`, so code 0
   * is kept.
   *
   * @param message - The error text.
   * @param args - The code and the location.
   */
  constructor(message: string, args?: HL7Error.ErrorArgs) {
    super(message);
    /* != null: table 0357's 0 (message accepted) is a code too */
    if (args?.hl7ErrorCode != null) this.hl7ErrorCode = args.hl7ErrorCode;
    if (args?.ackCode) this.ackCode = args.ackCode;
    if (args?.line != null) this.line = args.line;
    if (args?.severity) this.severity = args?.severity;
    if (args?.appErrorCode) this.appErrorCode = args?.appErrorCode;
    if (args?.segmentType) this.segmentType = args?.segmentType;
    if (args?.segmentSequence != null)
      this.segmentSequence = args?.segmentSequence;
    if (args?.fieldPosition != null) this.fieldPosition = args?.fieldPosition;
    if (args?.componentPosition != null)
      this.componentPosition = args?.componentPosition;
    if (args?.subComponentPosition != null)
      this.subComponentPosition = args?.subComponentPosition;
    if (args?.repetitionIndex != null)
      this.repetitionIndex = args?.repetitionIndex;
  }
}

/** Types that belong to `HL7Error`. */
export namespace HL7Error {
  /** The constructor arguments of `HL7Error`, all optional. */
  export interface ErrorArgs {
    /** The HL7 error code, from table 0357. */
    hl7ErrorCode?: number;
    /** The acknowledgment code a NAK for this error carries. */
    ackCode?: 'AE' | 'AR';
    /** Error, warning or information. Default `'E'`. */
    severity?: 'E' | 'W' | 'I';
    /** The application's own error code, written to ERR-5. */
    appErrorCode?: string;
    /** The line of the input where parsing failed, from 1. */
    line?: number;
    /** The ID of the segment the error is in. */
    segmentType?: string;
    /** The segment's occurrence among the message's segments of its type, from 1. */
    segmentSequence?: number;
    /** The field position, from 1. */
    fieldPosition?: number;
    /** The component position, from 1. */
    componentPosition?: number;
    /** The sub-component position, from 1. */
    subComponentPosition?: number;
    /** The field repetition, from 0. */
    repetitionIndex?: number;
  }
}
