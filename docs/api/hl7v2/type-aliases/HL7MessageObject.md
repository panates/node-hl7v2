[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7MessageObject

# HL7MessageObject\<V, K\>

```ts
type HL7MessageObject<V, K> = HL7VersionMessages[V][K];
```

A message as an object, as `HL7Message.toObject()` returns it and
`HL7Message.assign()` takes it: the interface of structure or message type
`K` in version `V` (`HL7MessageObject<'2.5', 'ORU_R01'>`), or any object for
a version or structure that is not typed.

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

<a id="type-parameter-k"></a> `K` *extends* `string`

</td>
</tr>
</tbody>
</table>
