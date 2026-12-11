[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / setPathValue

# setPathValue()

```ts
function setPathValue(
   message, 
   pathText, 
   value
): void;
```

Sets the value at a path: what `HL7Message.set()` does, without the
compile-time path check. A segment the message does not have is added where
the message structure puts it, through groups too, and only as the next
occurrence (`PID(1)` when there is one PID).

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

The path. It must name a field.

</td>
</tr>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
<td>

The value to set.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Throws

`Error` when the path is not valid, does not name a field, skips an
  occurrence, or names a segment that, once added, would not be where the
  path says.
