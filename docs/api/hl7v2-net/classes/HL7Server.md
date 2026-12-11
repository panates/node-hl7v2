[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7Server

# HL7Server

An MLLP server over TCP or TLS. It wraps a `net.Server` or `tls.Server`,
wraps each accepted connection in an `HL7Socket`, and passes each
received message to its handlers through an internal [HL7Router](HL7Router.md).
It answers each message with the acknowledgment its MSH-15 and MSH-16 ask
for, and answers a batch with a reply batch.

The constructor is protected: create a server with `createServer()` or
`createTlsServer()`.

## Example

```ts
const server = HL7Server.createServer(undefined, { validate: true });
server.use('ADT^A01', req => {
  console.log('Admit', req.message.get('PID-5-1'));
});
await server.listen(2575);
```

## Extends

- `AsyncEventEmitter`\<[`Events`](../namespaces/HL7Server/interfaces/Events.md)\>

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-acceptacknowledgment"></a> `acceptAcknowledgment?`

</td>
<td>

[`HL7AcceptAcknowledgment`](../type-aliases/HL7AcceptAcknowledgment.md)

</td>
<td>

When the accept acknowledgment is sent. Read when a message arrives. See
[HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-applicationname"></a> `applicationName?`

</td>
<td>

`string`

</td>
<td>

MSH-3 of the acknowledgments the server sends. Read when an
acknowledgment is sent. See [HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-batchacknowledgment"></a> `batchAcknowledgment?`

</td>
<td>

[`HL7BatchAcknowledgment`](../type-aliases/HL7BatchAcknowledgment.md)

</td>
<td>

What the reply to a received batch carries. Read when a batch has been
processed. See [HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-defaultcharset"></a> `defaultCharset?`

</td>
<td>

`string`

</td>
<td>

The character set for a received message with an empty or unknown
MSH-18. Applies to connections accepted after a change. See
[HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-facilityname"></a> `facilityName?`

</td>
<td>

`string`

</td>
<td>

MSH-4 of the acknowledgments the server sends. Read when an
acknowledgment is sent. See [HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-maxbufferpersocket"></a> `maxBufferPerSocket?`

</td>
<td>

`number`

</td>
<td>

The largest frame, in bytes, a connection accepts. Applies to
connections accepted after a change. See [HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-parsestrict"></a> `parseStrict?`

</td>
<td>

`boolean`

</td>
<td>

Parse received messages and batches in strict mode. Applies to
connections accepted after a change. See [HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-responsetimeout"></a> `responseTimeout?`

</td>
<td>

`number`

</td>
<td>

Milliseconds the handlers get for a message. Read when a message
arrives. See [HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
<tr>
<td>

<a id="property-validate"></a> `validate?`

</td>
<td>

 \| `boolean` \| [`HL7ValidateOptions`](../../hl7v2/interfaces/HL7ValidateOptions.md)

</td>
<td>

Validate received messages. Read when a message arrives, so a change
applies to the next message. See [HL7Server.Options](../namespaces/HL7Server/interfaces/Options.md).

</td>
</tr>
</tbody>
</table>

## Accessors

### connections

#### Get Signature

```ts
get connections(): number;
```

The number of connections open now.

##### Returns

`number`

***

### dropMaxConnection

#### Get Signature

```ts
get dropMaxConnection(): boolean;
```

The `dropMaxConnection` of the underlying Node.js server (Node.js 22.12
and 23.1 or later): begin closing connections once `maxConnections` is
reached. Effective only in cluster mode.

##### Returns

`boolean`

#### Set Signature

```ts
set dropMaxConnection(value): void;
```

Sets `dropMaxConnection` on the underlying Node.js server.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

##### Returns

`void`

***

### listening

#### Get Signature

```ts
get listening(): boolean;
```

Whether the server is listening for connections.

##### Returns

`boolean`

***

### maxConnections

#### Get Signature

```ts
get maxConnections(): number;
```

The `maxConnections` of the underlying Node.js server: connections are
rejected once the count reaches it. Not recommended once a socket has
been sent to a child with `child_process.fork()`.

##### Returns

`number`

#### Set Signature

```ts
set maxConnections(value): void;
```

Sets `maxConnections` on the underlying Node.js server.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`number`

</td>
</tr>
</tbody>
</table>

##### Returns

`void`

## Methods

### address()

```ts
address(): string | AddressInfo | null;
```

The bound address, as `net.Server.address()` returns it.

#### Returns

`string` \| `AddressInfo` \| `null`

`{ port, family, address }` for an IP socket, the name for a
pipe or Unix domain socket, or `null` before listening or after closing.

***

### beforeResponse()

```ts
beforeResponse(hook): void;
```

Adds a hook called with every answer the server sends to a request,
before it goes out: to change it, replace it or send nothing. A hook that
throws is reported as an `error` event, and the answer is sent without
it. See `HL7Router.beforeResponse()`.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`hook`

</td>
<td>

[`HL7ResponseHook`](../type-aliases/HL7ResponseHook.md)

</td>
<td>

The hook.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
server.beforeResponse((ack, { kind }) => {
  if (kind === 'accept' && ack.get('MSA-1') === 'CA') ack.set('MSA-1', 'AA');
});
```

***

### close()

```ts
close(waitRunningHandlers?): Promise<void>;
```

Stops the server. It accepts no new connections. With
`waitRunningHandlers`, it waits up to that long for the messages still
being processed. Then it closes every connection, each one waiting up to
the same time for its own `sendMessageWaitAck()` and `sendBatchWaitAck()`
calls in progress (see `HL7Socket.close()`). Then it closes the
underlying server.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`waitRunningHandlers?`

</td>
<td>

`number`

</td>
<td>

Milliseconds to wait. Without it, it does
not wait.

</td>
</tr>
</tbody>
</table>

#### Returns

`Promise`\<`void`\>

Resolves once the server is closed, or at once when it is not
listening.

#### Example

```ts
await server.close(5000); // wait up to 5 s for running handlers
```

***

### getConnections()

```ts
getConnections(): Promise<number>;
```

The number of open connections, from `net.Server.getConnections()`.
Works when sockets were sent to forks.

#### Returns

`Promise`\<`number`\>

The number of connections.

***

### listen()

#### Call Signature

```ts
listen(
   port?, 
   hostname?, 
   backlog?
): Promise<void>;
```

Starts listening, with the arguments of `net.Server.listen()`. Port `0`
asks the operating system for a free port; `address()` tells which.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`port?`

</td>
<td>

`number`

</td>
<td>

The port.

</td>
</tr>
<tr>
<td>

`hostname?`

</td>
<td>

`string`

</td>
<td>

The host name or address to bind to.

</td>
</tr>
<tr>
<td>

`backlog?`

</td>
<td>

`number`

</td>
<td>

The largest length of the queue of pending connections.

</td>
</tr>
</tbody>
</table>

##### Returns

`Promise`\<`void`\>

Resolves on the `listening` event. Rejects when the server
emits `error` first (a port in use, say).

##### Example

```ts
await server.listen(0);
const { port } = server.address() as AddressInfo;
```

#### Call Signature

```ts
listen(port?, hostname?): Promise<void>;
```

Starts listening, with the arguments of `net.Server.listen()`. Port `0`
asks the operating system for a free port; `address()` tells which.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`port?`

</td>
<td>

`number`

</td>
<td>

The port.

</td>
</tr>
<tr>
<td>

`hostname?`

</td>
<td>

`string`

</td>
<td>

The host name or address to bind to.

</td>
</tr>
</tbody>
</table>

##### Returns

`Promise`\<`void`\>

Resolves on the `listening` event. Rejects when the server
emits `error` first (a port in use, say).

##### Example

```ts
await server.listen(0);
const { port } = server.address() as AddressInfo;
```

#### Call Signature

```ts
listen(port?, backlog?): Promise<void>;
```

Starts listening, with the arguments of `net.Server.listen()`. Port `0`
asks the operating system for a free port; `address()` tells which.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`port?`

</td>
<td>

`number`

</td>
<td>

The port.

</td>
</tr>
<tr>
<td>

`backlog?`

</td>
<td>

`number`

</td>
<td>

The largest length of the queue of pending connections.

</td>
</tr>
</tbody>
</table>

##### Returns

`Promise`\<`void`\>

Resolves on the `listening` event. Rejects when the server
emits `error` first (a port in use, say).

##### Example

```ts
await server.listen(0);
const { port } = server.address() as AddressInfo;
```

#### Call Signature

```ts
listen(port?): Promise<void>;
```

Starts listening, with the arguments of `net.Server.listen()`. Port `0`
asks the operating system for a free port; `address()` tells which.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`port?`

</td>
<td>

`number`

</td>
<td>

The port.

</td>
</tr>
</tbody>
</table>

##### Returns

`Promise`\<`void`\>

Resolves on the `listening` event. Rejects when the server
emits `error` first (a port in use, say).

##### Example

```ts
await server.listen(0);
const { port } = server.address() as AddressInfo;
```

#### Call Signature

```ts
listen(path, backlog?): Promise<void>;
```

Starts listening, with the arguments of `net.Server.listen()`. Port `0`
asks the operating system for a free port; `address()` tells which.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`path`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`backlog?`

</td>
<td>

`number`

</td>
<td>

The largest length of the queue of pending connections.

</td>
</tr>
</tbody>
</table>

##### Returns

`Promise`\<`void`\>

Resolves on the `listening` event. Rejects when the server
emits `error` first (a port in use, say).

##### Example

```ts
await server.listen(0);
const { port } = server.address() as AddressInfo;
```

#### Call Signature

```ts
listen(path): Promise<void>;
```

Starts listening, with the arguments of `net.Server.listen()`. Port `0`
asks the operating system for a free port; `address()` tells which.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`path`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

##### Returns

`Promise`\<`void`\>

Resolves on the `listening` event. Rejects when the server
emits `error` first (a port in use, say).

##### Example

```ts
await server.listen(0);
const { port } = server.address() as AddressInfo;
```

#### Call Signature

```ts
listen(options): Promise<void>;
```

Starts listening, with the arguments of `net.Server.listen()`. Port `0`
asks the operating system for a free port; `address()` tells which.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`options`

</td>
<td>

`ListenOptions`

</td>
</tr>
</tbody>
</table>

##### Returns

`Promise`\<`void`\>

Resolves on the `listening` event. Rejects when the server
emits `error` first (a port in use, say).

##### Example

```ts
await server.listen(0);
const { port } = server.address() as AddressInfo;
```

***

### onError()

```ts
onError(handler, priority?): void;
```

Adds an error handler, or the error handlers of a router. Error handlers
run, in ascending `priority`, when a handler throws or passes an error to
`next()`. They see the error but do not clear it: once they have run,
the request is answered with a NAK for the error (unless a handler
answered it already) and the server emits `error`. See
`HL7Router.onError()`.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`handler`

</td>
<td>

 \| [`HL7Router`](HL7Router.md) \| [`HL7ErrorMiddleware`](../type-aliases/HL7ErrorMiddleware.md)

</td>
<td>

`undefined`

</td>
<td>

The error handler, or a router.

</td>
</tr>
<tr>
<td>

`priority?`

</td>
<td>

`number`

</td>
<td>

`0`

</td>
<td>

The order the handler runs in. Default `0`.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
server.onError((error, req) => {
  console.error(`${req.message.controlId} failed:`, error.message);
});
```

***

### ref()

```ts
ref(): this;
```

Undoes `unref()`: the program does not exit while this server runs (the
default). As `net.Server.ref()`.

#### Returns

`this`

The server.

***

### unref()

```ts
unref(): this;
```

Lets the program exit when this server is the only thing left running.
As `net.Server.unref()`.

#### Returns

`this`

The server.

***

### use()

#### Call Signature

```ts
use(handler, priority?): void;
```

Adds a handler, or a whole router, for every received message, or, given
a filter first, for the messages it matches. Handlers run in ascending
numeric `priority` (default `0`), and in the order they were added within
one priority. See `HL7Router.use()`.

A message no handler answers is acknowledged `AA`. A handler that throws,
or passes an error to `next()`, makes it `AE`, or `AR` for an `HL7Error`
with an HL7 error code from 200 to 203. Acknowledgments, and responses to
this side's own requests, are never routed.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`handler`

</td>
<td>

 \| [`HL7Router`](HL7Router.md) \| [`HL7Middleware`](../type-aliases/HL7Middleware.md)

</td>
<td>

The handler, or a router.

</td>
</tr>
<tr>
<td>

`priority?`

</td>
<td>

`number`

</td>
<td>

The order the handler runs in. Default `0`.

</td>
</tr>
</tbody>
</table>

##### Returns

`void`

##### Example

```ts
server.use('ADT^A01', (req, res) => admit(req.message));
server.use(['ORU^R01', 'ORU^R30'], req => storeResults(req.message));
server.use('ADT', adtRouter); // a whole router, for every ADT message
server.use((req, res, next) => {
  audit(req.message);
  next();
}, -10); // before the handlers of priority 0
```

#### Call Signature

```ts
use(
   filter, 
   handler, 
   priority?
): void;
```

Adds a handler, or a router's handlers, for the messages `filter`
matches. See the form without a filter for the order handlers run in.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`filter`

</td>
<td>

[`HL7MessageFilter`](../type-aliases/HL7MessageFilter.md)

</td>
<td>

Which messages the handler takes. See
[HL7MessageFilter](../type-aliases/HL7MessageFilter.md).

</td>
</tr>
<tr>
<td>

`handler`

</td>
<td>

 \| [`HL7Router`](HL7Router.md) \| [`HL7Middleware`](../type-aliases/HL7Middleware.md)

</td>
<td>

The handler, or a router.

</td>
</tr>
<tr>
<td>

`priority?`

</td>
<td>

`number`

</td>
<td>

The order the handler runs in. Default `0`.

</td>
</tr>
</tbody>
</table>

##### Returns

`void`

***

### createServer()

```ts
static createServer(listenerOptions?, options?): HL7Server;
```

Creates a server for plain TCP connections.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`listenerOptions?`

</td>
<td>

`ServerOpts`

</td>
<td>

Passed to `net.createServer()`.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/HL7Server/interfaces/Options.md)

</td>
<td>

The server's own options.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Server`

The server. Call `listen()` to start it.

#### Example

```ts
const server = HL7Server.createServer(undefined, {
  responseTimeout: 10000,
  batchAcknowledgment: 'errors',
});
```

***

### createTlsServer()

```ts
static createTlsServer(listenerOptions, options?): HL7Server;
```

Creates a server for TLS connections. A connection is taken once its TLS
handshake is done (the `secureConnection` event of `tls.Server`). A
failed handshake is reported as an `error` event with no socket.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`listenerOptions`

</td>
<td>

`TlsOptions`

</td>
<td>

Passed to `tls.createServer()`: the key and the
certificate, among others.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/HL7Server/interfaces/Options.md)

</td>
<td>

The server's own options.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Server`

The server. Call `listen()` to start it.

#### Example

```ts
const server = HL7Server.createTlsServer({
  key: readFileSync('server-key.pem'),
  cert: readFileSync('server-cert.pem'),
});
```
