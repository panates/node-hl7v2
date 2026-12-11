[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / ackModeOf

# ackModeOf()

```ts
function ackModeOf(message): HL7AckMode;
```

Reads MSH-15 and MSH-16 of a message, trimmed and upper-cased.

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

The message to read.

</td>
</tr>
</tbody>
</table>

## Returns

[`HL7AckMode`](../interfaces/HL7AckMode.md)

The acknowledgment mode.

## Example

```ts
ackModeOf(msg); // { enhanced: true, accept: 'AL', application: 'ER' }
```
