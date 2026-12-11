[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7DataTypeObject

# HL7DataTypeObject\<V, T\>

```ts
type HL7DataTypeObject<V, T> = HL7VersionTypes[V][T];
```

A composite data type of a version as an object: HL7DataTypeObject\<'2.5', 'XPN'\>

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

<a id="type-parameter-t"></a> `T` *extends* keyof [`HL7VersionTypes`](../interfaces/HL7VersionTypes.md)\[`V`\]

</td>
</tr>
</tbody>
</table>
