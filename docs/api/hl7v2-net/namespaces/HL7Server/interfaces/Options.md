[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [HL7Server](../README.md) / Options

# Options

The options of `createServer()` and `createTlsServer()`.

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

[`HL7AcceptAcknowledgment`](../../../type-aliases/HL7AcceptAcknowledgment.md)

</td>
<td>

When the accept acknowledgment MSH-15 asks for is sent: `'receipt'`
(default), before the handlers run; or `'processed'`, after them: `CA`
when they succeed, `CE` (`CR` for a rejection) when one throws, fails
the response or times out. See [HL7AcceptAcknowledgment](../../../type-aliases/HL7AcceptAcknowledgment.md).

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

MSH-3 (sending application) of every acknowledgment the server sends,
as an HD string (`APP^1.2.3^ISO`): accept acknowledgments,
`res.message`, NAKs and any message of type `ACK` sent with
`req.send()`. Without it, MSH-3 is the received message's MSH-5. Not
applied to the NAK the socket sends for a frame it cannot parse.

</td>
</tr>
<tr>
<td>

<a id="property-batchacknowledgment"></a> `batchAcknowledgment?`

</td>
<td>

[`HL7BatchAcknowledgment`](../../../type-aliases/HL7BatchAcknowledgment.md)

</td>
<td>

What the reply to a received batch carries: `'all'` (default),
`'errors'` or `'none'`. See [HL7BatchAcknowledgment](../../../type-aliases/HL7BatchAcknowledgment.md).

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

The character set used when MSH-18 is empty on a received message, or
names one this library does not know: an HL7 table 0211 value or an
iconv-lite encoding name. Default: UTF-8, which reads ASCII as well.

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

MSH-4 (sending facility) of the acknowledgments the server sends, as
`applicationName` is MSH-3. Without it, MSH-4 is the received
message's MSH-6.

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

The largest frame, in bytes, a connection accepts. A larger frame is
dropped, not parsed or routed, and that connection is closed with an
`error` ("Max buffer size exceeded"). Default: no limit.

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

Parse received messages and batches in strict mode (the `strict`
option of `HL7Message.parse()`). Default `false`.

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

Milliseconds the handlers get for a message. When they have not
finished by then and the message is not answered, it is answered with
`AE` (an `HL7ExchangeError` "Response timeout"). A handler that already
answered is not interrupted. This is not a timeout for
`sendMessageWaitAck()` on the server's sockets. Default `30000`.

</td>
</tr>
<tr>
<td>

<a id="property-validate"></a> `validate?`

</td>
<td>

 \| `boolean` \| [`HL7ValidateOptions`](../../../../hl7v2/interfaces/HL7ValidateOptions.md)

</td>
<td>

Validate each received message against its version's dictionary
(`HL7Message.validate()`). A message with errors of severity `E` is
answered with a NAK listing them (one ERR each) and is not passed to the
handlers. An options object chooses the checks (`structure`, `fields`,
`tables`). Default `false`.

</td>
</tr>
</tbody>
</table>
