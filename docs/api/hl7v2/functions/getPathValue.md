[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / getPathValue

# getPathValue()

```ts
function getPathValue(message, pathText): any;
```

Returns the value at a path: what `HL7Message.get()` returns, without the
compile-time path check. A path that ends at a segment or a field gives the
field's first component's value; one that ends at a component gives its
first sub-component's.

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

`message`

</td>
<td>

[`HL7Message`](../classes/HL7Message.md)\<`any`\>

</td>
<td>

The message.

</td>
</tr>
<tr>
<td>

`pathText`

</td>
<td>

`string`

</td>
<td>

The path.

</td>
</tr>
</tbody>
</table>

## Returns

`any`

The value, or `undefined` where there is none.

## Throws

`Error` when the path is not valid.
