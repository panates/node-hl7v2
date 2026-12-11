[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / findPathSegment

# findPathSegment()

```ts
function findPathSegment(message, path): 
  | HL7Segment<number, Record<string, any>, {
[field: number]: number;
}>
  | undefined;
```

Returns the segment a parsed path names. Without groups it is
`message.getSegment(path.segment, path.segmentIndex)`; with groups, the
segment found through `buildStructureTree()` and `HL7MessageNode.getNode()`.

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

`path`

</td>
<td>

[`HL7Path`](../interfaces/HL7Path.md)

</td>
<td>

The parsed path.

</td>
</tr>
</tbody>
</table>

## Returns

  \| [`HL7Segment`](../classes/HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{
\[`field`: `number`\]: `number`;
\}\>
  \| `undefined`

The segment, or `undefined` when the message has none there.
