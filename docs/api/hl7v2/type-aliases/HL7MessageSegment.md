[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7MessageSegment

# HL7MessageSegment\<V, S\>

```ts
type HL7MessageSegment<V, S> = HL7Segment<HL7SegmentField<V, S> & number, HL7VersionSegmentObjects[V][S], HL7VersionFieldComponents[V][S]>;
```

The segment type `HL7Message.addSegment()`, `getSegment()`,
`getSegmentFromLast()` and `header` return. For a message of a known
version, `field()` takes only the fields the version defines for `S`,
components are checked against their data types, and `toObject()` and
`assign()` use the version's segment object. Otherwise any number and any
object are accepted.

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

<a id="type-parameter-s"></a> `S` *extends* `string`

</td>
</tr>
</tbody>
</table>

## Example

```ts
const dg1 = new HL7Message('2.6').addSegment('DG1');
dg1.field(DG1Segment.DiagnosisCodeDG1); // fine
// dg1.field(2); compile error: DG1-2 is withdrawn in 2.6
```
