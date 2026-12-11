[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7MessageSegmentObject

# HL7MessageSegmentObject\<V, K\>

```ts
type HL7MessageSegmentObject<V, K> = V extends HL7TypedVersion ? K extends keyof HL7VersionSegments[V] ? HL7VersionSegments[V][K] : never : HL7SegmentObjects[K];
```

A segment as an object for a message of version `V`, as
`HL7Message.getSegmentObject()` returns it. It is the version's own
interface when `V` is a typed version (`HL7TypedVersion`, 2.1 to 2.9), and
otherwise the interface uniting every version (`HL7SegmentObjects[K]`, such
as `PIDObject`). It is `never` when the version has no such segment.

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

<a id="type-parameter-v"></a> `V` *extends* [`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
</tr>
<tr>
<td>

<a id="type-parameter-k"></a> `K` *extends* keyof [`HL7SegmentObjects`](../../hl7v2-dictionary/interfaces/HL7SegmentObjects.md)

</td>
</tr>
</tbody>
</table>
