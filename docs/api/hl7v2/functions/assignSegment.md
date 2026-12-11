[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / assignSegment

# assignSegment()

```ts
function assignSegment(segment, object): void;
```

Sets a segment's fields from an object shaped as `segmentToObject()` makes
it: what `HL7Segment.assign()` does, untyped. A field given is replaced; one
not given is kept; `null` writes HL7's null (`""`); `undefined` clears the
field. MSH-1 and MSH-2 are skipped.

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

`segment`

</td>
<td>

[`HL7Segment`](../classes/HL7Segment.md)

</td>
<td>

The segment.

</td>
</tr>
<tr>
<td>

`object`

</td>
<td>

`Record`\<`string`, `any`\>

</td>
<td>

The fields to set, by enum member name or field number.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Throws

`Error` (`Unknown field or component "..."`) for a key that is
  neither an enum member name nor a positive integer.
