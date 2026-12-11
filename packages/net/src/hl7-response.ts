import { HL7Message, MSASegment } from 'hl7v2';
import { ackCodeOf, ackModeOf, ackWanted } from './helpers/acknowledgment.js';
import type { HL7Request } from './hl7-request.js';
import type { HL7Socket } from './hl7-socket.js';

type SendWatcher = (message: HL7Message) => void;

/*
 * The responses watching each socket's 'send' event. One listener per socket
 * tells them all, so a connection with many requests in flight does not pile
 * up one listener per request (and Node's MaxListenersExceededWarning).
 */
const sendWatchers = new WeakMap<
  HL7Socket,
  { watchers: Set<SendWatcher>; dispatch: SendWatcher }
>();

function watchSent(socket: HL7Socket, watcher: SendWatcher) {
  let entry = sendWatchers.get(socket);
  if (!entry) {
    const watchers = new Set<SendWatcher>();
    const dispatch: SendWatcher = message => {
      for (const w of watchers) w(message);
    };
    entry = { watchers, dispatch };
    sendWatchers.set(socket, entry);
    socket.on('send', dispatch);
  }
  entry.watchers.add(watcher);
}

function unwatchSent(socket: HL7Socket, watcher: SendWatcher) {
  const entry = sendWatchers.get(socket);
  if (!entry?.watchers.delete(watcher) || entry.watchers.size) return;
  socket.removeListener('send', entry.dispatch);
  sendWatchers.delete(socket);
}

/**
 * The answer to a request. Its `message` starts as the request's `AA`
 * acknowledgment (`req.message.createAck()`). Handlers may change it or
 * replace it. The router sends it when the handlers are done, unless the
 * request was answered another way or MSH-16 asks for no such
 * acknowledgment.
 */
export class HL7Response {
  /** Whether an answer to the request was seen going out. */
  protected _finished = false;
  /** Watches the socket, or the reply batch, for an answer to the request. */
  protected _onSend: (message: HL7Message) => void;
  /** The request this response answers. */
  readonly request: HL7Request;
  /** The error given to `failed()`. */
  error?: Error;
  /** The acknowledgment to send: `AA` at first, a NAK after `failed()`. */
  message: HL7Message;

  /**
   * Creates the response and starts watching for an answer to the request.
   *
   * @param request - The request to answer.
   */
  constructor(request: HL7Request) {
    this.request = request;
    this.message = request.message.createAck();
    /*
     * Finished once *this* request is answered - by this response's message, or
     * by any message acknowledging the request's control ID (MSA-2). Other
     * messages sent on the same socket, such as the answers to concurrent
     * requests, do not count.
     */
    this._onSend = (sent: HL7Message) => {
      if (sent !== this.message && !this._answers(sent)) return;
      this._finished = true;
      this.dispose();
    };
    if (request.batch) request.batch.listeners.add(this._onSend);
    else watchSent(request.socket, this._onSend);
  }

  /** The request's socket. */
  get socket(): HL7Socket {
    return this.request.socket;
  }

  /**
   * Whether the request is answered: by this response's `message`, or by any
   * message whose MSA-2 is the request's control ID and whose MSA-1 is not an
   * accept code (`CA`, `CE`, `CR`), sent on the socket or into the reply
   * batch. Messages that answer other requests on the same socket do not
   * count.
   */
  get finished(): boolean {
    return this._finished || this.request.answered;
  }

  /**
   * Records `error` and, unless `message` is already an `AE` or `AR`,
   * replaces `message` with a NAK for it (`req.message.createNak([error])`).
   * The NAK is `AR` when the error is an `HL7Error` whose `ackCode` is
   * `'AR'`, or one with no `ackCode` and an HL7 error code from 200 to 203
   * (unsupported message type, event, processing ID or version). Otherwise it
   * is `AE`. The error's text goes to MSA-3, and an ERR segment carries its
   * code (207, application internal error, when it has none).
   *
   * @param error - The error processing failed with.
   *
   * @example
   * ```ts
   * server.use('ORU^R01', (req, res) => {
   *   if (!req.message.getSegment('OBX')) {
   *     res.failed(new HL7Error('No results in the message', { hl7ErrorCode: 207 }));
   *   }
   * });
   * ```
   */
  failed(error: Error) {
    this.error = error;
    const msa = this.message.getSegment('MSA');
    const code = msa?.field(MSASegment.AcknowledgmentCode).getValue();
    if (code !== 'AE' && code !== 'AR') {
      this.message = this.request.message.createNak([error]);
    }
  }

  /**
   * Stops watching the socket (or the reply batch) for an answer to the
   * request. `HL7Router.handle()` calls it when the request is done;
   * `finished` no longer changes after it.
   */
  dispose() {
    this.request.batch?.listeners.delete(this._onSend);
    unwatchSent(this.request.socket, this._onSend);
  }

  /**
   * Whether the request wants the application acknowledgment `message` would
   * send. In original mode it always does. In enhanced mode MSH-16 decides:
   * `AL` or empty always, `NE` never, `ER` for `AE` / `AR` only, `SU` for
   * `AA` only. See `ackWanted()`.
   */
  get acknowledgmentWanted(): boolean {
    return ackWanted(
      ackModeOf(this.request.message).application,
      ackCodeOf(this.message),
    );
  }

  /**
   * Whether a sent message answers the request for the application.
   *
   * @param sent - A message sent on the socket or into the reply batch.
   */
  protected _answers(sent: HL7Message): boolean {
    const controlId = this.request.message.controlId;
    if (!controlId) return false;
    const msa = sent.getSegment('MSA');
    /* An accept (commit) acknowledgment does not answer for the application */
    if (
      /^C[AER]$/.test(
        String(msa?.field(MSASegment.AcknowledgmentCode).getValue()),
      )
    ) {
      return false;
    }
    return msa?.field(MSASegment.MessageControlID).toHL7String() === controlId;
  }
}
