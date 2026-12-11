[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / acceptMessage

# acceptMessage()

```ts
function acceptMessage(
   message, 
   socket, 
   validate, 
   when?
): boolean;
```

Takes a received message in, before routing. `HL7Server` and `Hl7Client`
call it for each message they route.

1. When `validate` is set, validates the message and keeps the errors of
   severity `E`.
2. When MSH-15 is valued, sends the accept acknowledgment if MSH-15 wants
   it: `CA`, or with errors a `CE` (or `CR`, see `HL7Message.createNak()`)
   listing them. Returns `true` only when there are no errors. With `when`
   set to `'processed'`, the `CA` is not sent: it is left to
   `HL7Request.sendAccept()`.
3. Otherwise, with errors, sends a NAK (`AE`, or `AR`) listing them if
   MSH-16 wants it, and returns `false`.
4. Otherwise returns `true`.

## Parameters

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

The received message.

</td>
</tr>
<tr>
<td>

`socket`

</td>
<td>

[`HL7Socket`](../classes/HL7Socket.md) \| ((`ack`, `error?`) => `void`)

</td>
<td>

`undefined`

</td>
<td>

Where an acknowledgment goes: an `HL7Socket`, or a function
that sends it. The function also gets the first error, for a message not
accepted.

</td>
</tr>
<tr>
<td>

`validate`

</td>
<td>

 \| `boolean` \| [`HL7ValidateOptions`](../../hl7v2/interfaces/HL7ValidateOptions.md) \| `undefined`

</td>
<td>

`undefined`

</td>
<td>

Validate the message: `true`, or the validation options.

</td>
</tr>
<tr>
<td>

`when?`

</td>
<td>

[`HL7AcceptAcknowledgment`](../type-aliases/HL7AcceptAcknowledgment.md)

</td>
<td>

`'receipt'`

</td>
<td>

When the accept acknowledgment is sent. Default `'receipt'`.

</td>
</tr>
</tbody>
</table>

## Returns

`boolean`

Whether the message is to be processed (routed).
