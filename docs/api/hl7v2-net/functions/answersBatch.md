[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / answersBatch

# answersBatch()

```ts
function answersBatch(reply, sent): boolean;
```

Whether a received batch file answers one sent: its FHS-12 is the sent
FHS-11. When the sent file has no FHS-11 or the reply has no FHS, its first
BHS-12 must be the sent first BHS-11.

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

`reply`

</td>
<td>

[`HL7BatchFile`](../../hl7v2/classes/HL7BatchFile.md)

</td>
<td>

The batch file received.

</td>
</tr>
<tr>
<td>

`sent`

</td>
<td>

[`HL7BatchFile`](../../hl7v2/classes/HL7BatchFile.md)

</td>
<td>

The batch file sent.

</td>
</tr>
</tbody>
</table>

## Returns

`boolean`
