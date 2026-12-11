[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / identifyBatchFile

# identifyBatchFile()

```ts
function identifyBatchFile(file): void;
```

Gives the file header, and each batch header, that has no control ID
(field 11) a random one, so a reply can refer to it.
`HL7Socket.sendBatch()` and `sendBatchWaitAck()` call it.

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

`file`

</td>
<td>

[`HL7BatchFile`](../../hl7v2/classes/HL7BatchFile.md)

</td>
<td>

The batch file to send. It is changed in place.

</td>
</tr>
</tbody>
</table>

## Returns

`void`
