[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [Hl7Client](../README.md) / Events

# Events

The events of an `Hl7Client`, with their arguments. It has the events of
[HL7Socket.Events](../../HL7Socket/interfaces/Events.md), forwarded from the current connection, and
these. `connect` fires once per connection, reconnections included (for
TLS, before the handshake), and `ready` once the connection can be used.
Errors of connection attempts are not emitted after `close()`. A
`batch` event is a batch that is not the reply awaited by
`sendBatchWaitAck()`.

## Example

```ts
client.on('reconnecting', (attempt, delay) =>
  console.log(`Reconnecting (${attempt}) in ${delay} ms`),
);
```

## Extends

- [`Events`](../../HL7Socket/interfaces/Events.md)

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

\[`file`: [`HL7BatchFile`](../../../../hl7v2/classes/HL7BatchFile.md)\]

</td>
<td>

A batch was received that is not the reply awaited by `sendBatchWaitAck()`.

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

The socket closed.

</td>
</tr>
<tr>
<td>

<a id="property-connect"></a> `connect`

</td>
<td>

\[\]

</td>
<td>

The socket connected.

</td>
</tr>
<tr>
<td>

<a id="property-data"></a> `data`

</td>
<td>

\[`buffer`: `Buffer`\<`ArrayBufferLike`\>\]

</td>
<td>

A complete frame was received, start and end bytes included.

</td>
</tr>
<tr>
<td>

<a id="property-disconnect"></a> `disconnect`

</td>
<td>

\[`error?`: `Error`\]

</td>
<td>

The connection failed or was lost. While reconnection is on, it carries
an error (`"TCP socket connection lost[: reason]"`); after `close()`,
none.

</td>
</tr>
<tr>
<td>

<a id="property-error"></a> `error`

</td>
<td>

\[`error`: `Error`\]

</td>
<td>

A socket error (`ECONNRESET` reads "Connection reset by peer"), a
framing error, a parse error or a send error.

</td>
</tr>
<tr>
<td>

<a id="property-lookup"></a> `lookup`

</td>
<td>

\[`err`: `Error` \| `null`, `address`: `string`, `family`: `number` \| `null`, `host`: `string`\]

</td>
<td>

The socket's DNS lookup.

</td>
</tr>
<tr>
<td>

<a id="property-message"></a> `message`

</td>
<td>

\[`message`: [`HL7Message`](../../../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../../../hl7v2-dictionary/type-aliases/HL7Version.md)\>\]

</td>
<td>

A message was received and parsed.

</td>
</tr>
<tr>
<td>

<a id="property-ready"></a> `ready`

</td>
<td>

\[\]

</td>
<td>

The socket is ready: `ready` for a TCP socket, `secureConnect` for a TLS socket.

</td>
</tr>
<tr>
<td>

<a id="property-reconnect"></a> `reconnect`

</td>
<td>

\[`socket`: `Socket`\]

</td>
<td>

A reconnection attempt succeeded.

</td>
</tr>
<tr>
<td>

<a id="property-reconnecting"></a> `reconnecting`

</td>
<td>

\[`n`: `number`, `delay`: `number`\]

</td>
<td>

A reconnection attempt is about to be made: the attempt number and the
delay waited, in milliseconds.

</td>
</tr>
<tr>
<td>

<a id="property-send"></a> `send`

</td>
<td>

\[`message`: [`HL7Message`](../../../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../../../hl7v2-dictionary/type-aliases/HL7Version.md)\>\]

</td>
<td>

A message was written.

</td>
</tr>
<tr>
<td>

<a id="property-sendbatch"></a> `sendBatch`

</td>
<td>

\[`file`: [`HL7BatchFile`](../../../../hl7v2/classes/HL7BatchFile.md)\]

</td>
<td>

A batch was written.

</td>
</tr>
<tr>
<td>

<a id="property-warning"></a> `warning`

</td>
<td>

\[`warning`: [`Warning`](../../HL7Socket/interfaces/Warning.md)\]

</td>
<td>

The socket worked around a problem. See [HL7Socket.Warning](../../HL7Socket/interfaces/Warning.md).

</td>
</tr>
<tr>
<td>

<a id="property-write"></a> `write`

</td>
<td>

\[`buffer`: `Buffer`\<`ArrayBufferLike`\>\]

</td>
<td>

A frame was written.

</td>
</tr>
</tbody>
</table>
