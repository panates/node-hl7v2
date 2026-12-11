import {
  BHSSegment,
  FHSSegment,
  HL7Batch,
  HL7BatchFile,
  type HL7Message,
  HL7Segment,
  MSASegment,
} from 'hl7v2';
import { uid } from 'uid';

/*
 * Batches over MLLP (HL7 v2 chapter 2, "Batch protocol", and the MLLP
 * appendix): one block holds a message, or a batch - FHS ... FTS, or
 * BHS ... BTS. The receiver processes each message as if it came alone, and
 * answers the batch with a batch: its acknowledgments, as the receiver
 * chooses (see HL7BatchAcknowledgment), each reply batch referring to the
 * batch it answers (BHS-12, FHS-12 the received BHS-11, FHS-11).
 */

/**
 * Which acknowledgments a reply batch carries. These are the standard's
 * options:
 *
 * - `'all'`: every message's acknowledgment (the default of the server and
 *   the client).
 * - `'errors'`: only those of messages not accepted (any MSA-1 other than
 *   `AA` and `CA`); a batch with no messages when all were accepted.
 * - `'none'`: no reply batch at all.
 */
export type HL7BatchAcknowledgment = 'all' | 'errors' | 'none';

/**
 * Whether a received block is a batch: it starts with `FHS` or `BHS`, after
 * a UTF-8 byte order mark, NUL bytes (UTF-16) or leading non-word characters.
 *
 * @param data - The content of one MLLP block.
 */
export function isBatchData(data: Buffer): boolean {
  let at = 0;
  /* After a byte order mark: UTF-8's, or a UTF-16 one */
  if (data[0] === 0xef && data[1] === 0xbb && data[2] === 0xbf) at = 3;
  const head = data
    .subarray(at, at + 8)
    .toString('latin1')
    .replace(/\0/g, '')
    .replace(/^\W+/, '');
  return head.startsWith('FHS') || head.startsWith('BHS');
}

/**
 * Where the answers to the messages of one received batch go instead of the
 * socket: they are kept for the reply batch (`req.batch`). A response that
 * watches for its request being answered is told, as the socket's `send`
 * event tells it.
 */
export class HL7BatchReplies {
  /** The answers gathered so far. */
  readonly messages: HL7Message[] = [];
  /** Called with each message sent into this object. */
  readonly listeners = new Set<(message: HL7Message) => void>();

  /**
   * Adds a message to `messages` and calls the listeners.
   *
   * @param message - The answer.
   */
  send(message: HL7Message) {
    this.messages.push(message);
    for (const listener of this.listeners) listener(message);
  }
}

/** Whether an acknowledgment accepts its message: AA or CA */
const accepted = (ack: HL7Message) =>
  /^[AC]A$/.test(
    String(
      ack.getSegment('MSA')?.field(MSASegment.AcknowledgmentCode).getValue(),
    ),
  );

/** A header answering one: sender and receiver swapped, the reference set */
function answerHeader(
  received: HL7Segment,
  carrier: HL7Message,
  referenceField: number,
): HL7Segment {
  const out = new HL7Segment(carrier, received.segmentType);
  const copy = (to: number, from: number) =>
    out.field(to).fromHL7String(received.field(from).toHL7String());
  /* FHS and BHS alike: 3/4 sending application/facility, 5/6 receiving */
  copy(3, 5);
  copy(4, 6);
  copy(5, 3);
  copy(6, 4);
  out.field(7).setValue(new Date());
  out.field(11).setValue(uid(8));
  out.field(referenceField).setValue(received.field(11).getValue());
  return out;
}

/**
 * Builds the reply to a received batch file, in the same shape: an FHS (and
 * FTS) when it had one, a BHS (and BTS) for each batch that had one. Each
 * reply header has the sending and receiving application and facility
 * swapped (fields 3/4 and 5/6), the current time in field 7, a new control ID
 * in field 11, and the received control ID in field 12 (FHS-12, BHS-12).
 *
 * @param received - The batch file received.
 * @param replies - `replies[i]` holds the acknowledgments of batch `i`.
 * @param policy - Which acknowledgments to keep: `'errors'` keeps those that
 * are not `AA` or `CA`; any other value keeps all.
 * @returns The reply batch file.
 */
export function replyBatchFile(
  received: HL7BatchFile,
  replies: HL7Message[][],
  policy: HL7BatchAcknowledgment,
): HL7BatchFile {
  const out = new HL7BatchFile();
  const version = received.messages[0]?.version;
  if (received.header) {
    const carrier = HL7BatchFile.create(version).header!.message;
    out.header = answerHeader(
      received.header,
      carrier,
      FHSSegment.ReferenceFileControlID,
    );
    out.trailer = new HL7Segment(carrier, 'FTS');
  }
  received.batches.forEach((batch, i) => {
    const reply = new HL7Batch();
    if (batch.header) {
      const carrier = HL7Batch.create(version).header!.message;
      reply.header = answerHeader(
        batch.header,
        carrier,
        BHSSegment.ReferenceBatchControlID,
      );
      reply.trailer = new HL7Segment(carrier, 'BTS');
    }
    reply.messages = (replies[i] || []).filter(
      ack => policy === 'all' || !accepted(ack),
    );
    out.batches.push(reply);
  });
  return out;
}

/**
 * Whether a received batch file answers one sent: its FHS-12 is the sent
 * FHS-11. When the sent file has no FHS-11 or the reply has no FHS, its first
 * BHS-12 must be the sent first BHS-11.
 *
 * @param reply - The batch file received.
 * @param sent - The batch file sent.
 */
export function answersBatch(reply: HL7BatchFile, sent: HL7BatchFile): boolean {
  const sentFile = sent.header?.field(FHSSegment.FileControlID).getValue();
  if (sentFile && reply.header) {
    return (
      reply.header.field(FHSSegment.ReferenceFileControlID).getValue() ===
      sentFile
    );
  }
  const sentBatch = sent.batches[0]?.header
    ?.field(BHSSegment.BatchControlID)
    .getValue();
  return (
    !!sentBatch &&
    reply.batches[0]?.header
      ?.field(BHSSegment.ReferenceBatchControlID)
      .getValue() === sentBatch
  );
}

/**
 * Gives the file header, and each batch header, that has no control ID
 * (field 11) a random one, so a reply can refer to it.
 * `HL7Socket.sendBatch()` and `sendBatchWaitAck()` call it.
 *
 * @param file - The batch file to send. It is changed in place.
 */
export function identifyBatchFile(file: HL7BatchFile) {
  const id = (segment: HL7Segment | undefined) => {
    const field = segment?.field(11);
    if (field && !field.getValue()) field.setValue(uid(8));
  };
  id(file.header);
  for (const b of file.batches) id(b.header);
}
