[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7CheckedPath

# HL7CheckedPath\<V, P\>

```ts
type HL7CheckedPath<V, P> = string extends P ? string : PathTarget<P> extends [infer S, infer F, infer C, infer Sub] ? F extends `${infer N extends number}` ? N extends HL7SegmentField<V, S> ? CheckParts<V, P, S, F & string, C, Sub> : `${S}-${N} is not a field of ${S} in ${V}` : P : P;
```

The path type `HL7Message.get()`, `getDate()` and `set()` take. For a
message of a known version and a literal path, it is `P` itself when the
field is one the version defines for the segment, and the component and
sub-component are ones the field's data type has. Otherwise it is a string
literal saying what is wrong, which the compiler reports:
`"DG1-2 is not a field of DG1 in 2.6"`,
`"PID-5: XPN has no component 99 in 2.6"`.

A field of a type the version does not define (OBX-5's `VARIES`) takes any
component. A path held in a `string`, a path of an untyped message, and a Z
segment's path are taken as they are.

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

<a id="type-parameter-v"></a> `V` *extends* [`HL7Message`](../classes/HL7Message.md)\[`"version"`\]

</td>
</tr>
<tr>
<td>

<a id="type-parameter-p"></a> `P` *extends* `string`

</td>
</tr>
</tbody>
</table>
