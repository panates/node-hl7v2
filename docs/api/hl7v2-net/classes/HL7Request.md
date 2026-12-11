[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7Request

# HL7Request

A received message, as the handlers see it.

## Constructors

### Constructor

```ts
new HL7Request(
   socket, 
   message, 
   batch?, 
   options?
): HL7Request;
```

Creates a request. `HL7Server` and `Hl7Client` create one for each
message they route.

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

`socket`

</td>
<td>

[`HL7Socket`](HL7Socket.md)

</td>
<td>

The connection the message came on.

</td>
</tr>
<tr>
<td>

`message`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

The received message.

</td>
</tr>
<tr>
<td>

`batch?`

</td>
<td>

[`HL7BatchReplies`](HL7BatchReplies.md)

</td>
<td>

The replies of the batch the message came in.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

 \| [`Options`](../namespaces/HL7Request/interfaces/Options.md) \| ((`message`) => `void`)

</td>
<td>

The options. A function in their place is taken as
`prepare`, as in 2.0.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Request`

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

<a id="property-batch"></a> `batch?`

</td>
<td>

`readonly`

</td>
<td>

[`HL7BatchReplies`](HL7BatchReplies.md)

</td>
<td>

The replies of the batch the message came in, when it came in one. Its
answers go there instead of the socket.

</td>
</tr>
<tr>
<td>

<a id="property-message"></a> `message`

</td>
<td>

`readonly`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

The received message.

</td>
</tr>
<tr>
<td>

<a id="property-socket"></a> `socket`

</td>
<td>

`readonly`

</td>
<td>

[`HL7Socket`](HL7Socket.md)

</td>
<td>

The connection the message came on.

</td>
</tr>
</tbody>
</table>

## Accessors

### acceptPending

#### Get Signature

```ts
get acceptPending(): boolean;
```

Whether the accept acknowledgment MSH-15 asks for is still held back:
with `acceptAcknowledgment: 'processed'`, until the request is processed.

##### Returns

`boolean`

***

### answered

#### Get Signature

```ts
get answered(): boolean;
```

Whether the request is answered for the application: an `AA`, `AE` or
`AR` whose MSA-2 is its control ID was given to `send()`. It is sent, or on
its way through the `beforeResponse` hooks. `res.finished` counts it.

##### Returns

`boolean`

## Methods

### flushed()

```ts
flushed(): Promise<void>;
```

Resolves once every answer given to `send()` so far is sent, or dropped.

#### Returns

`Promise`\<`void`\>

***

### send()

```ts
send(
   message, 
   kind?, 
   error?
): void;
```

Sends an answer to this request: on the socket, or, for a message that
came in a batch, into the reply batch.

The answer passes the `beforeResponse` hooks first, which may change,
replace or drop it. Answers go out in the order they were given; without
hooks, at once. An application acknowledgment of the request (`AA`, `AE`,
`AR` with its control ID in MSA-2) goes after the accept acknowledgment
still held back, which it decides: `CA` for `AA`, `CE` or `CR` otherwise.
On a server, an answer of type `ACK` gets the server's `applicationName`
and `facilityName` in MSH-3 and MSH-4 first. An answer whose MSA-2 is the
request's control ID finishes the request: no acknowledgment follows it.

A handler that answers a request itself, with something other than
`res.message`, uses this method rather than `req.socket.sendMessage()`,
which would send the answer on its own, outside the batch.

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

`message`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

`undefined`

</td>
<td>

The answer.

</td>
</tr>
<tr>
<td>

`kind?`

</td>
<td>

[`HL7ResponseKind`](../type-aliases/HL7ResponseKind.md)

</td>
<td>

`'reply'`

</td>
<td>

What the hooks are told the answer is. A handler's own
answer is a `'reply'`.

</td>
</tr>
<tr>
<td>

`error?`

</td>
<td>

`Error`

</td>
<td>

`undefined`

</td>
<td>

The error the answer reports, told to the hooks.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
server.use('QRY^A19', req => {
  const response = buildAdr(req.message); // an ADR^A19 whose MSA-2 is the query's MSH-10
  req.send(response);
});
```

***

### sendAccept()

```ts
sendAccept(error?): void;
```

Sends the accept acknowledgment held back while the request is
processed: `CA`, or, given the error processing failed with, a `CE` (`CR`
for a rejection, as `createNak()` decides) listing it, if MSH-15 wants
it. The router calls it when the handlers finish, before the application
acknowledgment, and the server calls it when they time out. A handler may
call it earlier, once the message is stored. It sends once, and nothing
when no acknowledgment is held back.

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

`error?`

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
server.use('ORU^R01', async (req, res, next) => {
  await store(req.message);
  req.sendAccept(); // CA now; indexing may take longer
  await index(req.message);
  next();
});
```
