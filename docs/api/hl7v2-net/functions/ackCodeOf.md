[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / ackCodeOf

# ackCodeOf()

```ts
function ackCodeOf(message): string;
```

The MSA-1 code of an acknowledgment.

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

`message`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

The acknowledgment.

</td>
</tr>
</tbody>
</table>

## Returns

`string`

The code, or `''` when the message has none.
