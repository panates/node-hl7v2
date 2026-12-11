[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7SegmentObject

# HL7SegmentObject\<V, S\>

```ts
type HL7SegmentObject<V, S> = HL7VersionSegments[V][S];
```

A segment of a version as an object: HL7SegmentObject\<'2.5', 'PID'\>

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-v"></a> `V` *extends* [`HL7TypedVersion`](HL7TypedVersion.md)

</td>
</tr>
<tr>
<td>

<a id="type-parameter-s"></a> `S` *extends* keyof [`HL7VersionSegments`](../interfaces/HL7VersionSegments.md)\[`V`\]

</td>
</tr>
</tbody>
</table>
