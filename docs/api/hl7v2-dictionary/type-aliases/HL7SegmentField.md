[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7SegmentField

# HL7SegmentField\<V, S\>

```ts
type HL7SegmentField<V, S> = HL7VersionSegmentFields[V][S];
```

The field positions segment S has in version V: HL7SegmentField\<'2.6', 'DG1'\>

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

<a id="type-parameter-v"></a> `V` *extends* keyof [`HL7VersionSegmentFields`](../interfaces/HL7VersionSegmentFields.md)

</td>
</tr>
<tr>
<td>

<a id="type-parameter-s"></a> `S` *extends* `string`

</td>
</tr>
</tbody>
</table>
