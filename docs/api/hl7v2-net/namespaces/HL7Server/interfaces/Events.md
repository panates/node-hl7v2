[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [HL7Server](../README.md) / Events

# Events

The events of an `HL7Server`, with their arguments.

## Example

```ts
server.on('connection', socket =>
  console.log(`Connected: ${socket.remoteAddress}:${socket.remotePort}`),
);
server.on('error', (error, socket) => console.error(error.message));
```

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

<a id="property-batch"></a> `batch`

</td>
<td>

\[`file`: [`HL7BatchFile`](../../../../hl7v2/classes/HL7BatchFile.md), `socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A batch was received (one block starting with FHS or BHS), before it is processed.

</td>
</tr>
<tr>
<td>

<a id="property-close"></a> `close`

</td>
<td>

\[\]

</td>
<td>

The server closed (the underlying server's `close` event), once per close.

</td>
</tr>
<tr>
<td>

<a id="property-connection"></a> `connection`

</td>
<td>

\[`socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A connection was accepted (for TLS, after the handshake).

</td>
</tr>
<tr>
<td>

<a id="property-data"></a> `data`

</td>
<td>

\[`Buffer`\<`ArrayBufferLike`\>, `socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A complete MLLP frame was received, start and end bytes included.

</td>
</tr>
<tr>
<td>

<a id="property-disconnect"></a> `disconnect`

</td>
<td>

\[`socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A connection closed.

</td>
</tr>
<tr>
<td>

<a id="property-drop"></a> `drop`

</td>
<td>

\[`data?`: `DropArgument`\]

</td>
<td>

A connection was dropped because `maxConnections` was reached.

</td>
</tr>
<tr>
<td>

<a id="property-error"></a> `error`

</td>
<td>

\[`error`: `Error`, [`HL7Socket`](../../../classes/HL7Socket.md) \| `undefined`\]

</td>
<td>

A server, TLS handshake, connection, parse or handler error. The socket
is `undefined` for errors of the server itself.

</td>
</tr>
<tr>
<td>

<a id="property-listening"></a> `listening`

</td>
<td>

\[\]

</td>
<td>

The server is listening.

</td>
</tr>
<tr>
<td>

<a id="property-message"></a> `message`

</td>
<td>

\[`message`: [`HL7Message`](../../../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../../../hl7v2-dictionary/type-aliases/HL7Version.md)\>, `socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A message was received, before it is processed. Emitted for every
message, acknowledgments and responses included.

</td>
</tr>
<tr>
<td>

<a id="property-send"></a> `send`

</td>
<td>

\[`message`: [`HL7Message`](../../../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../../../hl7v2-dictionary/type-aliases/HL7Version.md)\>, `socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A message was written to a connection.

</td>
</tr>
<tr>
<td>

<a id="property-sendbatch"></a> `sendBatch`

</td>
<td>

\[`file`: [`HL7BatchFile`](../../../../hl7v2/classes/HL7BatchFile.md), `socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A batch was written to a connection.

</td>
</tr>
<tr>
<td>

<a id="property-warning"></a> `warning`

</td>
<td>

\[`warning`: [`Warning`](../../HL7Socket/interfaces/Warning.md), `socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

A connection worked around a problem. See [HL7Socket.Warning](../../HL7Socket/interfaces/Warning.md).

</td>
</tr>
<tr>
<td>

<a id="property-write"></a> `write`

</td>
<td>

\[`buffer`: `Buffer`\<`ArrayBufferLike`\>, `socket`: [`HL7Socket`](../../../classes/HL7Socket.md)\]

</td>
<td>

An MLLP frame was written.

</td>
</tr>
</tbody>
</table>
