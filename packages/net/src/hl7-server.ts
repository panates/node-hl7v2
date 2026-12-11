import type { Buffer } from 'node:buffer';
import net from 'node:net';
import tls from 'node:tls';
import type { HL7BatchFile, HL7Message, HL7ValidateOptions } from 'hl7v2';
import { MSHSegment } from 'hl7v2';
import type { AddressInfo, ListenOptions, Socket } from 'net';
import { AsyncEventEmitter } from 'node-events-async';
import { uid } from 'uid';
import {
  acceptMessage,
  ackModeOf,
  type HL7AcceptAcknowledgment,
} from './helpers/acknowledgment.js';
import {
  type HL7BatchAcknowledgment,
  HL7BatchReplies,
  replyBatchFile,
} from './helpers/batch.js';
import { HL7ExchangeError } from './helpers/hl7-exchange-error.js';
import { isRoutable } from './helpers/is-routable.js';
import { HL7Request } from './hl7-request.js';
import { HL7Response } from './hl7-response.js';
import { HL7Router } from './hl7-router.js';
import { HL7Socket } from './hl7-socket.js';
import type {
  HL7ErrorMiddleware,
  HL7MessageFilter,
  HL7Middleware,
  HL7ResponseHook,
} from './types.js';

/**
 * An MLLP server over TCP or TLS. It wraps a `net.Server` or `tls.Server`,
 * wraps each accepted connection in an `HL7Socket`, and passes each
 * received message to its handlers through an internal {@link HL7Router}.
 * It answers each message with the acknowledgment its MSH-15 and MSH-16 ask
 * for, and answers a batch with a reply batch.
 *
 * The constructor is protected: create a server with `createServer()` or
 * `createTlsServer()`.
 *
 * @example
 * ```ts
 * const server = HL7Server.createServer(undefined, { validate: true });
 * server.use('ADT^A01', req => {
 *   console.log('Admit', req.message.get('PID-5-1'));
 * });
 * await server.listen(2575);
 * ```
 */
export class HL7Server extends AsyncEventEmitter<HL7Server.Events> {
  /** The underlying Node.js server. */
  protected _server: net.Server | tls.Server;
  /** The open connections. */
  protected _sockets = new Set<HL7Socket>();
  /** The router the `use()`, `onError()` and `beforeResponse()` calls go to. */
  protected _router = new HL7Router();
  /** The messages and batches being processed, for `close()` to wait for. */
  protected _runningHandlers = new Set<Promise<void>>();
  /** Set while `close()` runs. */
  protected _closing?: boolean;
  /**
   * Parse received messages and batches in strict mode. Applies to
   * connections accepted after a change. See {@link HL7Server.Options}.
   */
  parseStrict?: boolean;
  /**
   * The character set for a received message with an empty or unknown
   * MSH-18. Applies to connections accepted after a change. See
   * {@link HL7Server.Options}.
   */
  defaultCharset?: string;
  /**
   * Validate received messages. Read when a message arrives, so a change
   * applies to the next message. See {@link HL7Server.Options}.
   */
  validate?: boolean | HL7ValidateOptions;
  /**
   * When the accept acknowledgment is sent. Read when a message arrives. See
   * {@link HL7Server.Options}.
   */
  acceptAcknowledgment?: HL7AcceptAcknowledgment;
  /**
   * What the reply to a received batch carries. Read when a batch has been
   * processed. See {@link HL7Server.Options}.
   */
  batchAcknowledgment?: HL7BatchAcknowledgment;
  /**
   * MSH-3 of the acknowledgments the server sends. Read when an
   * acknowledgment is sent. See {@link HL7Server.Options}.
   */
  applicationName?: string;
  /**
   * MSH-4 of the acknowledgments the server sends. Read when an
   * acknowledgment is sent. See {@link HL7Server.Options}.
   */
  facilityName?: string;
  /**
   * The largest frame, in bytes, a connection accepts. Applies to
   * connections accepted after a change. See {@link HL7Server.Options}.
   */
  maxBufferPerSocket?: number;
  /**
   * Milliseconds the handlers get for a message. Read when a message
   * arrives. See {@link HL7Server.Options}.
   */
  responseTimeout?: number;

  /**
   * Creates a server for plain TCP connections.
   *
   * @param listenerOptions - Passed to `net.createServer()`.
   * @param options - The server's own options.
   * @returns The server. Call `listen()` to start it.
   *
   * @example
   * ```ts
   * const server = HL7Server.createServer(undefined, {
   *   responseTimeout: 10000,
   *   batchAcknowledgment: 'errors',
   * });
   * ```
   */
  static createServer(
    listenerOptions?: net.ServerOpts,
    options?: HL7Server.Options,
  ): HL7Server {
    return new HL7Server(net.createServer(listenerOptions), options);
  }

  /**
   * Creates a server for TLS connections. A connection is taken once its TLS
   * handshake is done (the `secureConnection` event of `tls.Server`). A
   * failed handshake is reported as an `error` event with no socket.
   *
   * @param listenerOptions - Passed to `tls.createServer()`: the key and the
   * certificate, among others.
   * @param options - The server's own options.
   * @returns The server. Call `listen()` to start it.
   *
   * @example
   * ```ts
   * const server = HL7Server.createTlsServer({
   *   key: readFileSync('server-key.pem'),
   *   cert: readFileSync('server-cert.pem'),
   * });
   * ```
   */
  static createTlsServer(
    listenerOptions: tls.TlsOptions,
    options?: HL7Server.Options,
  ): HL7Server {
    return new HL7Server(tls.createServer(listenerOptions), options);
  }

  /**
   * Wraps a Node.js server. Use `createServer()` or `createTlsServer()`.
   *
   * @param server - The `net.Server` or `tls.Server`.
   * @param options - The server's options.
   */
  protected constructor(
    server: net.Server | tls.Server,
    options?: HL7Server.Options,
  ) {
    super();
    this.maxBufferPerSocket = options?.maxBufferPerSocket;
    this.responseTimeout = options?.responseTimeout;
    this.parseStrict = options?.parseStrict;
    this.defaultCharset = options?.defaultCharset;
    this.validate = options?.validate;
    this.acceptAcknowledgment = options?.acceptAcknowledgment;
    this.batchAcknowledgment = options?.batchAcknowledgment;
    this.applicationName = options?.applicationName;
    this.facilityName = options?.facilityName;
    this._server = server;
    /*
     * A TLS server's 'connection' is the raw TCP socket, still encrypted; the
     * decrypted one comes with 'secureConnection', after the handshake
     */
    if (server instanceof tls.Server) {
      server.on('secureConnection', socket => this._connectionListener(socket));
      server.on('tlsClientError', error =>
        this.emit('error', error, undefined),
      );
    } else {
      server.on('connection', socket => this._connectionListener(socket));
    }
    this._server.on('listening', () => this.emit('listening'));
    this._server.on('close', () => this.emit('close'));
    this._server.on('drop', data => this.emit('drop', data));
    this._server.on('error', error => this.emit('error', error, undefined));
  }

  /** Whether the server is listening for connections. */
  get listening(): boolean {
    return this._server.listening;
  }

  /** The number of connections open now. */
  get connections(): number {
    return this._sockets.size;
  }

  /**
   * The `maxConnections` of the underlying Node.js server: connections are
   * rejected once the count reaches it. Not recommended once a socket has
   * been sent to a child with `child_process.fork()`.
   */
  get maxConnections(): number {
    return this._server.maxConnections;
  }

  /** Sets `maxConnections` on the underlying Node.js server. */
  set maxConnections(value: number) {
    this._server.maxConnections = value;
  }

  /**
   * The `dropMaxConnection` of the underlying Node.js server (Node.js 22.12
   * and 23.1 or later): begin closing connections once `maxConnections` is
   * reached. Effective only in cluster mode.
   */
  get dropMaxConnection(): boolean {
    // Added in: NodeJS v23.1.0, v22.12.0
    return (this._server as any).dropMaxConnection;
  }

  /** Sets `dropMaxConnection` on the underlying Node.js server. */
  set dropMaxConnection(value: boolean) {
    // Added in: NodeJS v23.1.0, v22.12.0
    (this._server as any).dropMaxConnection = value;
  }

  /**
   * Starts listening, with the arguments of `net.Server.listen()`. Port `0`
   * asks the operating system for a free port; `address()` tells which.
   *
   * @param port - The port.
   * @param hostname - The host name or address to bind to.
   * @param backlog - The largest length of the queue of pending connections.
   * @returns Resolves on the `listening` event. Rejects when the server
   * emits `error` first (a port in use, say).
   *
   * @example
   * ```ts
   * await server.listen(0);
   * const { port } = server.address() as AddressInfo;
   * ```
   */
  listen(port?: number, hostname?: string, backlog?: number): Promise<void>;
  listen(port?: number, hostname?: string): Promise<void>;
  listen(port?: number, backlog?: number): Promise<void>;
  listen(port?: number): Promise<void>;
  listen(path: string, backlog?: number): Promise<void>;
  listen(path: string): Promise<void>;
  listen(options: ListenOptions): Promise<void>;
  listen(...args: any[]): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const onListening = () => {
        this._server.removeListener('error', onError);
        resolve();
      };
      const onError = (error: Error) => {
        this._server.removeListener('listening', onListening);
        reject(error);
      };
      this._server.once('listening', onListening);
      this._server.once('error', onError);
      // @ts-ignore
      this._server.listen.call(this._server, ...(args as any));
    });
  }

  /**
   * The bound address, as `net.Server.address()` returns it.
   *
   * @returns `{ port, family, address }` for an IP socket, the name for a
   * pipe or Unix domain socket, or `null` before listening or after closing.
   */
  address(): AddressInfo | string | null {
    return this._server.address();
  }

  /**
   * Stops the server. It accepts no new connections. With
   * `waitRunningHandlers`, it waits up to that long for the messages still
   * being processed. Then it closes every connection, each one waiting up to
   * the same time for its own `sendMessageWaitAck()` and `sendBatchWaitAck()`
   * calls in progress (see `HL7Socket.close()`). Then it closes the
   * underlying server.
   *
   * @param waitRunningHandlers - Milliseconds to wait. Without it, it does
   * not wait.
   * @returns Resolves once the server is closed, or at once when it is not
   * listening.
   *
   * @example
   * ```ts
   * await server.close(5000); // wait up to 5 s for running handlers
   * ```
   */
  async close(waitRunningHandlers?: number): Promise<void> {
    if (!this.listening) return;
    this._closing = true;

    // Wait for running handlers to finish
    if (waitRunningHandlers && this._runningHandlers.size > 0) {
      await new Promise<void>(resolve => {
        // Timeout timer will resolve this promise to stop waiting
        const timer = setTimeout(() => {
          resolve();
        }, waitRunningHandlers).unref();
        Promise.allSettled(Array.from(this._runningHandlers)).then(() => {
          clearTimeout(timer);
          resolve();
        });
      });
    }

    await Promise.allSettled(
      Array.from(this._sockets.values()).map(socket =>
        socket.close(waitRunningHandlers),
      ),
    );
    /* The net server's own 'close' is the server's (see the constructor) */
    return new Promise<void>(resolve => {
      this._server.close(() => resolve());
    }).then(() => {
      delete this._closing;
    });
  }

  /**
   * Adds a handler, or a whole router, for every received message, or, given
   * a filter first, for the messages it matches. Handlers run in ascending
   * numeric `priority` (default `0`), and in the order they were added within
   * one priority. See `HL7Router.use()`.
   *
   * A message no handler answers is acknowledged `AA`. A handler that throws,
   * or passes an error to `next()`, makes it `AE`, or `AR` for an `HL7Error`
   * with an HL7 error code from 200 to 203. Acknowledgments, and responses to
   * this side's own requests, are never routed.
   *
   * @param handler - The handler, or a router.
   * @param priority - The order the handler runs in. Default `0`.
   *
   * @example
   * ```ts
   * server.use('ADT^A01', (req, res) => admit(req.message));
   * server.use(['ORU^R01', 'ORU^R30'], req => storeResults(req.message));
   * server.use('ADT', adtRouter); // a whole router, for every ADT message
   * server.use((req, res, next) => {
   *   audit(req.message);
   *   next();
   * }, -10); // before the handlers of priority 0
   * ```
   */
  use(handler: HL7Router | HL7Middleware, priority?: number): void;
  /**
   * Adds a handler, or a router's handlers, for the messages `filter`
   * matches. See the form without a filter for the order handlers run in.
   *
   * @param filter - Which messages the handler takes. See
   * {@link HL7MessageFilter}.
   * @param handler - The handler, or a router.
   * @param priority - The order the handler runs in. Default `0`.
   */
  use(
    filter: HL7MessageFilter,
    handler: HL7Router | HL7Middleware,
    priority?: number,
  ): void;
  use(...args: any[]): void {
    (this._router.use as any)(...args);
  }

  /**
   * Adds an error handler, or the error handlers of a router. Error handlers
   * run, in ascending `priority`, when a handler throws or passes an error to
   * `next()`. They see the error but do not clear it: once they have run,
   * the request is answered with a NAK for the error (unless a handler
   * answered it already) and the server emits `error`. See
   * `HL7Router.onError()`.
   *
   * @param handler - The error handler, or a router.
   * @param priority - The order the handler runs in. Default `0`.
   *
   * @example
   * ```ts
   * server.onError((error, req) => {
   *   console.error(`${req.message.controlId} failed:`, error.message);
   * });
   * ```
   */
  onError(handler: HL7Router | HL7ErrorMiddleware, priority = 0) {
    this._router.onError(handler, priority);
  }

  /**
   * Adds a hook called with every answer the server sends to a request,
   * before it goes out: to change it, replace it or send nothing. A hook that
   * throws is reported as an `error` event, and the answer is sent without
   * it. See `HL7Router.beforeResponse()`.
   *
   * @param hook - The hook.
   *
   * @example
   * ```ts
   * server.beforeResponse((ack, { kind }) => {
   *   if (kind === 'accept' && ack.get('MSA-1') === 'CA') ack.set('MSA-1', 'AA');
   * });
   * ```
   */
  beforeResponse(hook: HL7ResponseHook) {
    this._router.beforeResponse(hook);
  }

  /**
   * The number of open connections, from `net.Server.getConnections()`.
   * Works when sockets were sent to forks.
   *
   * @returns The number of connections.
   */
  async getConnections(): Promise<number> {
    return new Promise((resolve, reject) => {
      try {
        this._server.getConnections((error, count) => {
          if (error) reject(error);
          else resolve(count);
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Undoes `unref()`: the program does not exit while this server runs (the
   * default). As `net.Server.ref()`.
   *
   * @returns The server.
   */
  ref(): this {
    this._server.ref();
    return this;
  }

  /**
   * Lets the program exit when this server is the only thing left running.
   * As `net.Server.unref()`.
   *
   * @returns The server.
   */
  unref(): this {
    this._server.unref();
    return this;
  }

  /**
   * Wraps an accepted connection in an `HL7Socket` and forwards its events.
   *
   * @param tcpSocket - The accepted socket; for TLS, after the handshake.
   */
  protected _connectionListener(tcpSocket: Socket) {
    const socket = new HL7Socket(tcpSocket, {
      maxBufferSize: this.maxBufferPerSocket,
      parseStrict: this.parseStrict,
      defaultCharset: this.defaultCharset,
    });
    this._sockets.add(socket);
    socket.on('close', () => {
      this._sockets.delete(socket);
      this.emit('disconnect', socket);
    });
    socket.on('error', error => this.emit('error', error, socket));
    socket.on('warning', warning => this.emit('warning', warning, socket));
    socket.on('message', message => {
      this.emit('message', message, socket);
      this._onMessage(message, socket);
    });
    socket.on('batch', file => {
      this.emit('batch', file, socket);
      this._onBatch(file, socket);
    });
    socket.on('sendBatch', file => this.emit('sendBatch', file, socket));
    socket.on('send', message => this.emit('send', message, socket));
    socket.on('data', data => this.emit('data', data, socket));
    socket.on('write', data => this.emit('write', data, socket));
    this.emit('connection', socket);
  }

  /**
   * Processes a received message, and keeps track of it for `close()`.
   *
   * @param message - The received message.
   * @param socket - The connection it came on.
   */
  protected _onMessage(message: HL7Message, socket: HL7Socket) {
    const running = this._process(message, socket);
    this._runningHandlers.add(running);
    running.finally(() => {
      this._runningHandlers.delete(running);
    });
  }

  /**
   * Answers a received batch with a batch. Its messages are processed in
   * turn, each as if it came alone. Their acknowledgments are gathered into
   * the reply, as `batchAcknowledgment` keeps them; none is sent on its own.
   *
   * @param file - The received batch file.
   * @param socket - The connection it came on.
   */
  protected _onBatch(file: HL7BatchFile, socket: HL7Socket) {
    const running = (async () => {
      const replies: HL7Message[][] = [];
      for (const batch of file.batches) {
        const gathered = new HL7BatchReplies();
        for (const message of batch.messages) {
          await this._process(message, socket, gathered);
        }
        replies.push(gathered.messages);
      }
      const policy = this.batchAcknowledgment ?? 'all';
      if (policy === 'none' || !socket.writable) return;
      socket.sendBatch(replyBatchFile(file, replies, policy));
    })().catch(e => {
      this.emit('error', e, socket);
    });
    this._runningHandlers.add(running);
    running.finally(() => {
      this._runningHandlers.delete(running);
    });
  }

  /**
   * Puts the server's identity on an acknowledgment it sends: MSH-3 and
   * MSH-4 from `applicationName` and `facilityName`, when they are set.
   * Otherwise they stay the received MSH-5 and MSH-6.
   *
   * @param message - An answer about to be sent. Only an `ACK` is changed.
   */
  protected _identify(message: HL7Message) {
    if (!message.messageType.startsWith('ACK')) return;
    if (this.applicationName) {
      message.header
        .field(MSHSegment.SendingApplication)
        .fromHL7String(this.applicationName);
    }
    if (this.facilityName) {
      message.header
        .field(MSHSegment.SendingFacility)
        .fromHL7String(this.facilityName);
    }
  }

  /**
   * Processes one message: accepts it, routes it and answers it.
   *
   * @param message - The received message.
   * @param socket - The connection it came on.
   * @param batch - The replies of the batch it came in, when it came in one.
   * @returns Resolves once the message is answered.
   */
  protected _process(
    message: HL7Message,
    socket: HL7Socket,
    batch?: HL7BatchReplies,
  ): Promise<void> {
    // A response to our own request, or any acknowledgment, is not answered
    if (!isRoutable(message, socket)) return Promise.resolve();
    const when = this.acceptAcknowledgment ?? 'receipt';
    /* Every answer goes through the request: the hooks, then out */
    const req = new HL7Request(socket, message, batch, {
      prepare: m => this._identify(m),
      acceptPending: when === 'processed' && !!ackModeOf(message).accept,
      beforeResponse: this._router.responseHooks,
      onError: e => this.emit('error', e, socket),
    });
    const accepted = acceptMessage(
      message,
      (ack, error) => req.send(ack, error ? 'reject' : 'accept', error),
      this.validate,
      when,
    );
    if (!accepted) return req.flushed();
    return new Promise<void>(resolve => {
      const done = () => req.flushed().then(resolve);
      if (!message.header.field(MSHSegment.MessageControlID).getValue())
        message.header.field(MSHSegment.MessageControlID).setValue(uid(8));
      const res = new HL7Response(req);
      const timeoutTimer = setTimeout(() => {
        try {
          // A handler that answered and is still running is not interrupted
          if (res.finished) return;
          res.failed(new HL7ExchangeError('Response timeout'));
          req.sendAccept(res.error);
          if (res.acknowledgmentWanted)
            req.send(res.message, 'reject', res.error);
        } catch (e: any) {
          // The socket may be gone - sendMessage reports that as an error event too
          this.emit('error', e, socket);
        } finally {
          done();
        }
      }, this.responseTimeout || 30000).unref();

      this._router.handle(req, res, err => {
        clearTimeout(timeoutTimer);
        if (err) this.emit('error', err, socket);
        done();
      });
    });
  }
}

export namespace HL7Server {
  /**
   * The events of an `HL7Server`, with their arguments.
   *
   * @example
   * ```ts
   * server.on('connection', socket =>
   *   console.log(`Connected: ${socket.remoteAddress}:${socket.remotePort}`),
   * );
   * server.on('error', (error, socket) => console.error(error.message));
   * ```
   */
  export interface Events {
    /** The server is listening. */
    listening: [];
    /** The server closed (the underlying server's `close` event), once per close. */
    close: [];
    /** A connection was accepted (for TLS, after the handshake). */
    connection: [socket: HL7Socket];
    /** A connection closed. */
    disconnect: [socket: HL7Socket];
    /** A connection was dropped because `maxConnections` was reached. */
    drop: [data?: net.DropArgument];
    /**
     * A server, TLS handshake, connection, parse or handler error. The socket
     * is `undefined` for errors of the server itself.
     */
    error: [error: Error, HL7Socket | undefined];
    /**
     * A message was received, before it is processed. Emitted for every
     * message, acknowledgments and responses included.
     */
    message: [message: HL7Message, socket: HL7Socket];
    /** A batch was received (one block starting with FHS or BHS), before it is processed. */
    batch: [file: HL7BatchFile, socket: HL7Socket];
    /** A message was written to a connection. */
    send: [message: HL7Message, socket: HL7Socket];
    /** A batch was written to a connection. */
    sendBatch: [file: HL7BatchFile, socket: HL7Socket];
    /** A complete MLLP frame was received, start and end bytes included. */
    data: [Buffer, socket: HL7Socket];
    /** An MLLP frame was written. */
    write: [buffer: Buffer, socket: HL7Socket];
    /** A connection worked around a problem. See {@link HL7Socket.Warning}. */
    warning: [warning: HL7Socket.Warning, socket: HL7Socket];
  }

  /** The options of `createServer()` and `createTlsServer()`. */
  export interface Options {
    /**
     * MSH-3 (sending application) of every acknowledgment the server sends,
     * as an HD string (`APP^1.2.3^ISO`): accept acknowledgments,
     * `res.message`, NAKs and any message of type `ACK` sent with
     * `req.send()`. Without it, MSH-3 is the received message's MSH-5. Not
     * applied to the NAK the socket sends for a frame it cannot parse.
     */
    applicationName?: string;
    /**
     * MSH-4 (sending facility) of the acknowledgments the server sends, as
     * `applicationName` is MSH-3. Without it, MSH-4 is the received
     * message's MSH-6.
     */
    facilityName?: string;
    /**
     * The largest frame, in bytes, a connection accepts. A larger frame is
     * dropped, not parsed or routed, and that connection is closed with an
     * `error` ("Max buffer size exceeded"). Default: no limit.
     */
    maxBufferPerSocket?: number;
    /**
     * Milliseconds the handlers get for a message. When they have not
     * finished by then and the message is not answered, it is answered with
     * `AE` (an `HL7ExchangeError` "Response timeout"). A handler that already
     * answered is not interrupted. This is not a timeout for
     * `sendMessageWaitAck()` on the server's sockets. Default `30000`.
     */
    responseTimeout?: number;
    /**
     * Parse received messages and batches in strict mode (the `strict`
     * option of `HL7Message.parse()`). Default `false`.
     */
    parseStrict?: boolean;
    /**
     * The character set used when MSH-18 is empty on a received message, or
     * names one this library does not know: an HL7 table 0211 value or an
     * iconv-lite encoding name. Default: UTF-8, which reads ASCII as well.
     */
    defaultCharset?: string;
    /**
     * Validate each received message against its version's dictionary
     * (`HL7Message.validate()`). A message with errors of severity `E` is
     * answered with a NAK listing them (one ERR each) and is not passed to the
     * handlers. An options object chooses the checks (`structure`, `fields`,
     * `tables`). Default `false`.
     */
    validate?: boolean | HL7ValidateOptions;
    /**
     * When the accept acknowledgment MSH-15 asks for is sent: `'receipt'`
     * (default), before the handlers run; or `'processed'`, after them: `CA`
     * when they succeed, `CE` (`CR` for a rejection) when one throws, fails
     * the response or times out. See {@link HL7AcceptAcknowledgment}.
     */
    acceptAcknowledgment?: HL7AcceptAcknowledgment;
    /**
     * What the reply to a received batch carries: `'all'` (default),
     * `'errors'` or `'none'`. See {@link HL7BatchAcknowledgment}.
     */
    batchAcknowledgment?: HL7BatchAcknowledgment;
  }
}
