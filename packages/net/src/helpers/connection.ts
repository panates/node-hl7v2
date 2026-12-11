import { EventEmitter } from 'node:events';
import net from 'node:net';
import tls from 'node:tls';

/**
 * A SOCKS proxy a client connects through: v4 (with v4a, the proxy
 * resolving a host name) or v5, with a user ID (v4) or a user name and
 * password (v5) when the proxy asks for them. The shape of the `socks`
 * package's SocksProxy.
 */
export interface HL7ProxyOptions {
  /** The proxy's host name or address. */
  host: string;
  /** The proxy's port. */
  port: number;
  /** The SOCKS version: 4 (v4a when the server is given by name) or 5. */
  type: 4 | 5;
  /** v4: the user ID; v5: the user name */
  userId?: string;
  /** v5: the password, with userId */
  password?: string;
}

/**
 * Opens a connection to `host`:`port` and resolves with the connected
 * socket, plain TCP: a TLS client starts TLS over it. The client calls it
 * for every connection attempt, reconnects included. The client also gives
 * up on the attempt after `timeout`.
 */
export type HL7ConnectionFactory = (options: {
  host: string;
  port: number;
  /** Milliseconds the attempt may take (the client's connectTimeout) */
  timeout?: number;
}) => Promise<net.Socket>;

/**
 * The connection factory the client's `proxy` option uses: a SOCKS
 * `CONNECT` through `proxy` to the server. The `socks` package is loaded the
 * first time a proxy is used.
 *
 * @param proxy - The SOCKS proxy.
 * @returns A factory for the client's `createConnection` option.
 */
export function socksConnection(proxy: HL7ProxyOptions): HL7ConnectionFactory {
  return async ({ host, port, timeout }) => {
    /* Loaded on first use: a client without a proxy never needs it */
    const { SocksClient } = await import('socks');
    const { socket } = await SocksClient.createConnection({
      command: 'connect',
      destination: { host, port },
      proxy: {
        host: proxy.host,
        port: proxy.port,
        type: proxy.type,
        userId: proxy.userId,
        password: proxy.password,
      },
      timeout,
    });
    return socket;
  };
}

/**
 * A connection being opened by a factory (a proxy, or one of the caller's).
 * It stands for its socket until the socket is ready; over TLS, until the
 * handshake is done. It emits what the reconnect logic listens for
 * (`connect`, `error`, `close`, `end`). `Hl7Client` uses it.
 */
export class HL7PendingConnection extends EventEmitter {
  /** The socket, once the factory has opened it. */
  socket?: net.Socket;
  /** Set by `end()` and `destroy()`: a socket that opens later is destroyed. */
  protected _ended = false;

  /**
   * Starts opening the connection.
   *
   * @param open - Opens the socket.
   * @param readyEvent - The socket event that marks it ready:
   * `'secureConnect'` over TLS. Without it, the socket is ready once open.
   */
  constructor(open: () => Promise<net.Socket>, readyEvent?: string) {
    super();
    open().then(
      socket => {
        if (this._ended) {
          socket.destroy();
          return;
        }
        this.socket = socket;
        /* After the reconnect logic stopped listening, an error is the HL7Socket's */
        socket.on('error', e => {
          if (this.listenerCount('error')) this.emit('error', e);
        });
        socket.on('close', () => this.emit('close'));
        socket.on('end', () => this.emit('end'));
        if (readyEvent) socket.once(readyEvent, () => this.emit('connect'));
        else this.emit('connect');
      },
      error => {
        if (this.listenerCount('error')) this.emit('error', error);
        this.emit('close');
      },
    );
  }

  /** Ends the socket, or drops an attempt still under way. */
  end() {
    this._ended = true;
    this.socket?.end();
  }

  /**
   * Destroys the socket, or drops an attempt still under way.
   *
   * @param error - Emitted as `error`.
   */
  destroy(error?: Error) {
    this._ended = true;
    if (this.socket) this.socket.destroy(error);
    else if (error && this.listenerCount('error')) this.emit('error', error);
  }
}

/**
 * Opens a client connection through a factory: the socket it gives, and for
 * a TLS client a TLS socket over it, with the client's TLS options. The
 * server's name is used for SNI and the certificate check.
 *
 * @param factory - Opens the plain socket.
 * @param options - The client's connection options.
 * @param secure - Whether to start TLS over the socket.
 * @param timeout - Passed to the factory: the client's `connectTimeout`.
 * @returns The pending connection.
 */
export function openThrough(
  factory: HL7ConnectionFactory,
  options: tls.ConnectionOptions & net.TcpNetConnectOpts,
  secure: boolean,
  timeout?: number,
): HL7PendingConnection {
  return new HL7PendingConnection(
    async () => {
      const socket = await factory({
        host: options.host || 'localhost',
        port: options.port,
        timeout,
      });
      if (!secure) return socket;
      const { host } = options;
      return tls.connect({
        ...options,
        socket,
        /* SNI and the certificate check are for the server, not the proxy */
        servername:
          options.servername ?? (host && !net.isIP(host) ? host : undefined),
      });
    },
    secure ? 'secureConnect' : undefined,
  );
}
