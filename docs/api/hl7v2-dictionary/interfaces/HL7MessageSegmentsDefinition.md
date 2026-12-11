[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7MessageSegmentsDefinition

# HL7MessageSegmentsDefinition

A segment or a group in a message structure.

## Example

```ts
dictionaries['2.5'].messages.ADT_A01.segments!.PROCEDURE;
// { idx: 15, desc: 'Procedure', segments: {
//     PR1: { idx: 0, min: 1, max: 1, desc: 'Procedures' },
//     ROL: { idx: 1, desc: 'Role' } } }
```

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-aliases"></a> `aliases?`

</td>
<td>

`string`[]

</td>
<td>

For a group, the names the same group has in other versions of the
message. `HL7MessageNode.getNode()` in `hl7v2` finds a group by either.

</td>
</tr>
<tr>
<td>

<a id="property-choice"></a> `choice?`

</td>
<td>

`boolean`

</td>
<td>

A choice: the message carries one of the items in `segments` (an
alternative is a segment or a group). ORM_O01's OBR, RQD, RQ1, RXO, ODS,
ODT is one. `HL7Message.buildStructureTree()` in `hl7v2` matches the one
present.

</td>
</tr>
<tr>
<td>

<a id="property-desc"></a> `desc?`

</td>
<td>

`string`

</td>
<td>

Description

</td>
</tr>
<tr>
<td>

<a id="property-idx"></a> `idx`

</td>
<td>

`number`

</td>
<td>

Position among its siblings, from 0

</td>
</tr>
<tr>
<td>

<a id="property-max"></a> `max?`

</td>
<td>

`number`

</td>
<td>

Maximum occurrences; absent is unbounded (repeating)

</td>
</tr>
<tr>
<td>

<a id="property-min"></a> `min?`

</td>
<td>

`number`

</td>
<td>

Minimum occurrences; absent is 0 (optional)

</td>
</tr>
<tr>
<td>

<a id="property-segment"></a> `segment?`

</td>
<td>

`string`

</td>
<td>

The segment type, when the key is not it: a segment repeated among its
siblings is keyed with a number from the second (the second `PID` of
ADT_A17 is `PID2`, with `segment: 'PID'`)

</td>
</tr>
<tr>
<td>

<a id="property-segments"></a> `segments?`

</td>
<td>

`Record`\<`string`, `HL7MessageSegmentsDefinition`\>

</td>
<td>

A group's own structure; absent for a segment

</td>
</tr>
</tbody>
</table>
