[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / segmentToObject

# segmentToObject()

```ts
function segmentToObject(segment): Record<string, any>;
```

Returns a segment as a plain object: what `HL7Segment.toObject()` returns,
untyped.

The keys are the field enum's member names (`PIDSegment.PatientName` gives
`PatientName`). A composite value is an object keyed by its data type's
enum (`XPNType.FamilyName` gives `FamilyName`); a composite component is an
object keyed by its sub-components. A field the version lets repeat is an
array. Empty values are left out; HL7's null (`""`) is `null`. A position no
enum names (a Z segment's field) is keyed by its number. A `VARIES` field
(OBX-5) is text when it is one value; with components, it is keyed by the
data type OBX-2 names, or by position where that is not known.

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
</tbody>
</table>

## Returns

`Record`\<`string`, `any`\>

The segment as an object.
