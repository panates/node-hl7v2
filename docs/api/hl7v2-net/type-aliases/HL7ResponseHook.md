[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7ResponseHook

# HL7ResponseHook

```ts
type HL7ResponseHook = (response, context) => 
  | HL7Message
  | null
  | undefined
  | void
  | Promise<
  | HL7Message
  | null
  | undefined
| void>;
```

Called with an answer to a request before it is sent. See
`HL7Router.beforeResponse()`.

## Parameters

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

`response`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

The answer about to be sent.

</td>
</tr>
<tr>
<td>

`context`

</td>
<td>

[`HL7ResponseContext`](../interfaces/HL7ResponseContext.md)

</td>
<td>

What the answer is, the request and the socket.

</td>
</tr>
</tbody>
</table>

## Returns

  \| [`HL7Message`](../../hl7v2/classes/HL7Message.md)
  \| `null`
  \| `undefined`
  \| `void`
  \| `Promise`\<
  \| [`HL7Message`](../../hl7v2/classes/HL7Message.md)
  \| `null`
  \| `undefined`
  \| `void`\>

Nothing to send the answer (changed in place, or not), another
message to send instead, or `null` to send nothing. May be a promise.
