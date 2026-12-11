[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7Response

# HL7Response

The answer to a request. Its `message` starts as the request's `AA`
acknowledgment (`req.message.createAck()`). Handlers may change it or
replace it. The router sends it when the handlers are done, unless the
request was answered another way or MSH-16 asks for no such
acknowledgment.

## Constructors

### Constructor

```ts
new HL7Response(request): HL7Response;
```

Creates the response and starts watching for an answer to the request.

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

`request`

</td>
<td>

[`HL7Request`](HL7Request.md)

</td>
<td>

The request to answer.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Response`

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Modifier</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-error"></a> `error?`

</td>
<td>

`public`

</td>
<td>

`Error`

</td>
<td>

The error given to `failed()`.

</td>
</tr>
<tr>
<td>

<a id="property-message"></a> `message`

</td>
<td>

`public`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

The acknowledgment to send: `AA` at first, a NAK after `failed()`.

</td>
</tr>
<tr>
<td>

<a id="property-request"></a> `request`

</td>
<td>

`readonly`

</td>
<td>

[`HL7Request`](HL7Request.md)

</td>
<td>

The request this response answers.

</td>
</tr>
</tbody>
</table>

## Accessors

### acknowledgmentWanted

#### Get Signature

```ts
get acknowledgmentWanted(): boolean;
```

Whether the request wants the application acknowledgment `message` would
send. In original mode it always does. In enhanced mode MSH-16 decides:
`AL` or empty always, `NE` never, `ER` for `AE` / `AR` only, `SU` for
`AA` only. See `ackWanted()`.

##### Returns

`boolean`

***

### finished

#### Get Signature

```ts
get finished(): boolean;
```

Whether the request is answered: by this response's `message`, or by any
message whose MSA-2 is the request's control ID and whose MSA-1 is not an
accept code (`CA`, `CE`, `CR`), sent on the socket or into the reply
batch. Messages that answer other requests on the same socket do not
count.

##### Returns

`boolean`

***

### socket

#### Get Signature

```ts
get socket(): HL7Socket;
```

The request's socket.

##### Returns

[`HL7Socket`](HL7Socket.md)

## Methods

### dispose()

```ts
dispose(): void;
```

Stops watching the socket (or the reply batch) for an answer to the
request. `HL7Router.handle()` calls it when the request is done;
`finished` no longer changes after it.

#### Returns

`void`

***

### failed()

```ts
failed(error): void;
```

Records `error` and, unless `message` is already an `AE` or `AR`,
replaces `message` with a NAK for it (`req.message.createNak([error])`).
The NAK is `AR` when the error is an `HL7Error` whose `ackCode` is
`'AR'`, or one with no `ackCode` and an HL7 error code from 200 to 203
(unsupported message type, event, processing ID or version). Otherwise it
is `AE`. The error's text goes to MSA-3, and an ERR segment carries its
code (207, application internal error, when it has none).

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

`error`

</td>
<td>

`Error`

</td>
<td>

The error processing failed with.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
server.use('ORU^R01', (req, res) => {
  if (!req.message.getSegment('OBX')) {
    res.failed(new HL7Error('No results in the message', { hl7ErrorCode: 207 }));
  }
});
```
