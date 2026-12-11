import {
  type HL7Message,
  type HL7ValidateOptions,
  MSASegment,
  MSHSegment,
} from 'hl7v2';
import type { HL7Socket } from '../hl7-socket.js';

/*
 * HL7 acknowledgment modes (HL7 v2 chapter 2, "Acknowledgment messages").
 *
 * Original mode - MSH-15 and MSH-16 both empty: the receiver answers every
 * message with one application acknowledgment, AA, AE or AR.
 *
 * Enhanced mode - either valued, each one of AL (always), NE (never), ER
 * (on error or reject only), SU (on success only):
 * - MSH-15 asks for an accept (commit) acknowledgment: CA when the message is
 *   accepted, CE when it is not (an error in it), CR when it is rejected
 *   (unsupported type, event, processing ID or version). Empty, none is sent.
 *   It is sent on receipt, before processing - or, for a receiver whose
 *   handlers commit the message to safe storage, once they have
 *   (HL7AcceptAcknowledgment).
 * - MSH-16 asks for the application acknowledgment, sent after processing.
 *   Empty, it is sent, as in original mode.
 */

/**
 * An MSH-15 or MSH-16 value: `AL` (always), `NE` (never), `ER` (on error or
 * reject only), `SU` (on success only), or `''` when the field is empty.
 */
export type HL7AckCondition = 'AL' | 'NE' | 'ER' | 'SU' | '';

/**
 * When the accept acknowledgment MSH-15 asks for is sent. This is the
 * `acceptAcknowledgment` option of `HL7Server` and `Hl7Client`:
 *
 * - `'receipt'` (default): on receipt, before the handlers run.
 * - `'processed'`: once the handlers finish: `CA` when they succeed, `CE`
 *   (`CR` for a rejection) when one throws, calls `res.failed()` or times
 *   out. Use it when the handlers are what stores the message, so that `CA`
 *   means it is stored. See `HL7Request.sendAccept()`.
 */
export type HL7AcceptAcknowledgment = 'receipt' | 'processed';

/** The acknowledgment mode of a message, as `ackModeOf()` reads it. */
export interface HL7AckMode {
  /** Whether MSH-15 or MSH-16 is valued (enhanced mode). */
  enhanced: boolean;
  /** MSH-15 */
  accept: HL7AckCondition;
  /** MSH-16 */
  application: HL7AckCondition;
}

/**
 * Reads MSH-15 and MSH-16 of a message, trimmed and upper-cased.
 *
 * @param message - The message to read.
 * @returns The acknowledgment mode.
 *
 * @example
 * ```ts
 * ackModeOf(msg); // { enhanced: true, accept: 'AL', application: 'ER' }
 * ```
 */
export function ackModeOf(message: HL7Message): HL7AckMode {
  const read = (pos: number) =>
    String(message.header.field(pos).getValue() ?? '')
      .trim()
      .toUpperCase() as HL7AckCondition;
  const accept = read(MSHSegment.AcceptAcknowledgmentType);
  const application = read(MSHSegment.ApplicationAcknowledgmentType);
  return { enhanced: !!(accept || application), accept, application };
}

/**
 * Whether an acknowledgment with MSA-1 `code` is to be sent under
 * `condition`: `NE` never; `ER` only for a code other than `AA` and `CA`;
 * `SU` only for `AA` or `CA`; `AL` or empty always.
 *
 * @param condition - The MSH-15 or MSH-16 value.
 * @param code - The MSA-1 code of the acknowledgment.
 * @returns Whether to send it.
 *
 * @example
 * ```ts
 * ackWanted('ER', 'AA'); // false
 * ackWanted('ER', 'AE'); // true
 * ```
 */
export function ackWanted(condition: HL7AckCondition, code: string): boolean {
  const success = code === 'AA' || code === 'CA';
  switch (condition) {
    case 'NE':
      return false;
    case 'ER':
      return !success;
    case 'SU':
      return success;
    default:
      return true;
  }
}

/**
 * The MSA-1 code of an acknowledgment.
 *
 * @param message - The acknowledgment.
 * @returns The code, or `''` when the message has none.
 */
export function ackCodeOf(message: HL7Message): string {
  return String(
    message
      .getSegment('MSA')
      ?.field(MSASegment.AcknowledgmentCode)
      .getValue() ?? '',
  );
}

/**
 * Whether `ack` answers `message` for the application: its MSA-1 is `AA`,
 * `AE` or `AR`, and its MSA-2 is the message's control ID.
 *
 * @param ack - The acknowledgment.
 * @param message - The message it may answer.
 */
export function acknowledges(ack: HL7Message, message: HL7Message): boolean {
  const controlId = message.controlId;
  const msa = ack.getSegment('MSA');
  return (
    !!controlId &&
    /^A[AER]$/.test(ackCodeOf(ack)) &&
    msa?.field(MSASegment.MessageControlID).toHL7String() === controlId
  );
}

/**
 * Takes a received message in, before routing. `HL7Server` and `Hl7Client`
 * call it for each message they route.
 *
 * 1. When `validate` is set, validates the message and keeps the errors of
 *    severity `E`.
 * 2. When MSH-15 is valued, sends the accept acknowledgment if MSH-15 wants
 *    it: `CA`, or with errors a `CE` (or `CR`, see `HL7Message.createNak()`)
 *    listing them. Returns `true` only when there are no errors. With `when`
 *    set to `'processed'`, the `CA` is not sent: it is left to
 *    `HL7Request.sendAccept()`.
 * 3. Otherwise, with errors, sends a NAK (`AE`, or `AR`) listing them if
 *    MSH-16 wants it, and returns `false`.
 * 4. Otherwise returns `true`.
 *
 * @param message - The received message.
 * @param socket - Where an acknowledgment goes: an `HL7Socket`, or a function
 * that sends it. The function also gets the first error, for a message not
 * accepted.
 * @param validate - Validate the message: `true`, or the validation options.
 * @param when - When the accept acknowledgment is sent. Default `'receipt'`.
 * @returns Whether the message is to be processed (routed).
 */
export function acceptMessage(
  message: HL7Message,
  socket: HL7Socket | ((ack: HL7Message, error?: Error) => void),
  validate: boolean | HL7ValidateOptions | undefined,
  when: HL7AcceptAcknowledgment = 'receipt',
): boolean {
  const send =
    typeof socket === 'function'
      ? socket
      : (m: HL7Message) => socket.sendMessage(m);
  const errors = validate
    ? message
        .validate(validate === true ? undefined : validate)
        .filter(e => e.severity === 'E')
    : [];
  const mode = ackModeOf(message);
  if (mode.accept) {
    if (!errors.length && when === 'processed') return true;
    const ack = errors.length
      ? message.createNak(errors, 'accept')
      : message.createAck('CA');
    if (ackWanted(mode.accept, ackCodeOf(ack))) send(ack, errors[0]);
    return !errors.length;
  }
  if (errors.length) {
    const nak = message.createNak(errors);
    if (ackWanted(mode.application, ackCodeOf(nak))) send(nak, errors[0]);
    return false;
  }
  return true;
}
