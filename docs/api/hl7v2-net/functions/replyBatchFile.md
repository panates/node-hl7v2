[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / replyBatchFile

# replyBatchFile()

```ts
function replyBatchFile(
   received, 
   replies, 
   policy
): HL7BatchFile;
```

Builds the reply to a received batch file, in the same shape: an FHS (and
FTS) when it had one, a BHS (and BTS) for each batch that had one. Each
reply header has the sending and receiving application and facility
swapped (fields 3/4 and 5/6), the current time in field 7, a new control ID
in field 11, and the received control ID in field 12 (FHS-12, BHS-12).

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

`received`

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

`replies`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)\>[][]

</td>
<td>

`replies[i]` holds the acknowledgments of batch `i`.

</td>
</tr>
<tr>
<td>

`policy`

</td>
<td>

[`HL7BatchAcknowledgment`](../type-aliases/HL7BatchAcknowledgment.md)

</td>
<td>

Which acknowledgments to keep: `'errors'` keeps those that
are not `AA` or `CA`; any other value keeps all.

</td>
</tr>
</tbody>
</table>

## Returns

[`HL7BatchFile`](../../hl7v2/classes/HL7BatchFile.md)

The reply batch file.
