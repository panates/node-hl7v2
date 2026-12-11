[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / isHeaderSegment

# isHeaderSegment()

```ts
function isHeaderSegment(segmentType): boolean;
```

Whether the segment's first two fields are the delimiters themselves,
written right after the segment ID: true for `MSH`, and for the batch
headers `FHS` and `BHS`.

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

`segmentType`

</td>
<td>

`string`

</td>
<td>

The segment ID.

</td>
</tr>
</tbody>
</table>

## Returns

`boolean`
