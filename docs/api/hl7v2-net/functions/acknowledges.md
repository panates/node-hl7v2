[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / acknowledges

# acknowledges()

```ts
function acknowledges(ack, message): boolean;
```

Whether `ack` answers `message` for the application: its MSA-1 is `AA`,
`AE` or `AR`, and its MSA-2 is the message's control ID.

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

`ack`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

The acknowledgment.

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

The message it may answer.

</td>
</tr>
</tbody>
</table>

## Returns

`boolean`
