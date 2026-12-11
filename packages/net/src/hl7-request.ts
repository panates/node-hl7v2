import { HL7Error, type HL7Message } from 'hl7v2';
import {
  ackCodeOf,
  ackModeOf,
  acknowledges,
  ackWanted,
} from './helpers/acknowledgment.js';
import type { HL7BatchReplies } from './helpers/batch.js';
import type { HL7Socket } from './hl7-socket.js';
import type { HL7ResponseHook, HL7ResponseKind } from './types.js';

/** A received message, as the handlers see it. */
export class HL7Request {
  /** The connection the message came on. */
  readonly socket: HL7Socket;
  /** The received message. */
  readonly message: HL7Message;
  /**
   * The replies of the batch the message came in, when it came in one. Its
   * answers go there instead of the socket.
   */
  readonly batch?: HL7BatchReplies;

  /** Called on every answer before it is sent (the server's identity on it). */
  protected readonly _prepare?: (message: HL7Message) => void;
  /** The `beforeResponse` hooks every answer passes. */
  protected readonly _hooks: HL7ResponseHook[];
  /** Called with an error a hook threw, or one sending a hooked answer. */
  protected readonly _onError?: (error: Error) => void;
  /** Whether the accept acknowledgment is still held back. */
  protected _acceptPending: boolean;
  /** Whether an application acknowledgment of the request was given to `send()`. */
  protected _answered = false;
  /** Answers going through the hooks, sent in the order they were given. */
  protected _queue?: Promise<void>;

  /**
   * Creates a request. `HL7Server` and `Hl7Client` create one for each
   * message they route.
   *
   * @param socket - The connection the message came on.
   * @param message - The received message.
   * @param batch - The replies of the batch the message came in.
   * @param options - The options. A function in their place is taken as
   * `prepare`, as in 2.0.
   */
  constructor(
    socket: HL7Socket,
    message: HL7Message,
    batch?: HL7BatchReplies,
    options?: HL7Request.Options | ((message: HL7Message) => void),
  ) {
    const opts = typeof options === 'function' ? { prepare: options } : options;
    this.socket = socket;
    this.message = message;
    this.batch = batch;
    this._prepare = opts?.prepare;
    this._hooks = opts?.beforeResponse ?? [];
    this._onError = opts?.onError;
    this._acceptPending = !!opts?.acceptPending;
  }

  /**
   * Whether the accept acknowledgment MSH-15 asks for is still held back:
   * with `acceptAcknowledgment: 'processed'`, until the request is processed.
   */
  get acceptPending(): boolean {
    return this._acceptPending;
  }

  /**
   * Whether the request is answered for the application: an `AA`, `AE` or
   * `AR` whose MSA-2 is its control ID was given to `send()`. It is sent, or on
   * its way through the `beforeResponse` hooks. `res.finished` counts it.
   */
  get answered(): boolean {
    return this._answered;
  }

  /**
   * Sends the accept acknowledgment held back while the request is
   * processed: `CA`, or, given the error processing failed with, a `CE` (`CR`
   * for a rejection, as `createNak()` decides) listing it, if MSH-15 wants
   * it. The router calls it when the handlers finish, before the application
   * acknowledgment, and the server calls it when they time out. A handler may
   * call it earlier, once the message is stored. It sends once, and nothing
   * when no acknowledgment is held back.
   *
   * @param error - The error processing failed with.
   *
   * @example
   * ```ts
   * server.use('ORU^R01', async (req, res, next) => {
   *   await store(req.message);
   *   req.sendAccept(); // CA now; indexing may take longer
   *   await index(req.message);
   *   next();
   * });
   * ```
   */
  sendAccept(error?: Error) {
    if (!this._acceptPending) return;
    this._acceptPending = false;
    const ack = error
      ? this.message.createNak([error], 'accept')
      : this.message.createAck('CA');
    if (ackWanted(ackModeOf(this.message).accept, ackCodeOf(ack))) {
      this.send(ack, 'accept', error);
    }
  }

  /**
   * Sends an answer to this request: on the socket, or, for a message that
   * came in a batch, into the reply batch.
   *
   * The answer passes the `beforeResponse` hooks first, which may change,
   * replace or drop it. Answers go out in the order they were given; without
   * hooks, at once. An application acknowledgment of the request (`AA`, `AE`,
   * `AR` with its control ID in MSA-2) goes after the accept acknowledgment
   * still held back, which it decides: `CA` for `AA`, `CE` or `CR` otherwise.
   * On a server, an answer of type `ACK` gets the server's `applicationName`
   * and `facilityName` in MSH-3 and MSH-4 first. An answer whose MSA-2 is the
   * request's control ID finishes the request: no acknowledgment follows it.
   *
   * A handler that answers a request itself, with something other than
   * `res.message`, uses this method rather than `req.socket.sendMessage()`,
   * which would send the answer on its own, outside the batch.
   *
   * @param message - The answer.
   * @param kind - What the hooks are told the answer is. A handler's own
   * answer is a `'reply'`.
   * @param error - The error the answer reports, told to the hooks.
   *
   * @example
   * ```ts
   * server.use('QRY^A19', req => {
   *   const response = buildAdr(req.message); // an ADR^A19 whose MSA-2 is the query's MSH-10
   *   req.send(response);
   * });
   * ```
   */
  send(message: HL7Message, kind: HL7ResponseKind = 'reply', error?: Error) {
    if (acknowledges(message, this.message)) {
      if (this._acceptPending) {
        const code = ackCodeOf(message);
        this.sendAccept(
          code === 'AA'
            ? undefined
            : (error ??
                new HL7Error(
                  String(message.get('MSA-3') ?? '') || 'Application error',
                  code === 'AR' ? { ackCode: 'AR' } : undefined,
                )),
        );
      }
      this._answered = true;
    }
    this._prepare?.(message);
    /* Without hooks, and nothing before it still on its way: at once */
    if (!this._hooks.length && !this._queue) {
      this._deliver(message);
      return;
    }
    const queued = (this._queue ?? Promise.resolve())
      .then(() => this._passHooks(message, kind, error))
      .then(out => {
        if (out) this._deliver(out);
      })
      .catch(e => this._onError?.(e))
      .finally(() => {
        if (this._queue === queued) this._queue = undefined;
      });
    this._queue = queued;
  }

  /** Resolves once every answer given to `send()` so far is sent, or dropped. */
  async flushed(): Promise<void> {
    while (this._queue) await this._queue;
  }

  /**
   * Runs the hooks in turn, each given what the one before returned. A hook
   * that throws is reported (`onError`) and passed over, so an answer is not
   * lost to a broken hook.
   *
   * @param message - The answer.
   * @param kind - What the answer is.
   * @param error - The error the answer reports.
   * @returns The message to send, or `null` to send nothing.
   */
  protected async _passHooks(
    message: HL7Message,
    kind: HL7ResponseKind,
    error?: Error,
  ): Promise<HL7Message | null> {
    let out = message;
    for (const hook of this._hooks) {
      try {
        const result = await hook(out, {
          kind,
          request: this,
          socket: this.socket,
          error,
        });
        if (result === null) return null;
        if (result) out = result;
      } catch (e: any) {
        this._onError?.(e instanceof Error ? e : new Error(String(e)));
      }
    }
    return out;
  }

  /**
   * Sends an answer into the reply batch, or on the socket.
   *
   * @param message - The answer.
   */
  protected _deliver(message: HL7Message) {
    if (this.batch) this.batch.send(message);
    else this.socket.sendMessage(message);
  }
}

export namespace HL7Request {
  /** The options of an `HL7Request`. All are optional. */
  export interface Options {
    /**
     * Called with every answer before the hooks. `HL7Server` uses it to set
     * MSH-3 and MSH-4 of its acknowledgments (`applicationName`,
     * `facilityName`).
     */
    prepare?: (message: HL7Message) => void;
    /**
     * Holds the accept acknowledgment back until the request is processed
     * (see `sendAccept()`). The server and the client set it with
     * `acceptAcknowledgment: 'processed'` when MSH-15 is valued.
     */
    acceptPending?: boolean;
    /**
     * The hooks every answer passes before it is sent (see
     * `HL7Router.beforeResponse()`).
     */
    beforeResponse?: HL7ResponseHook[];
    /**
     * Called with an error a hook threw, or one sending an answer that went
     * through the hooks.
     */
    onError?: (error: Error) => void;
  }
}
