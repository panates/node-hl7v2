[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7MessageNode

# HL7MessageNode

A node of a message's structure tree, as `HL7Message.buildStructureTree()`
builds it: the root (the structure) or a group, holding segments and groups
in order.

## Constructors

### Constructor

```ts
new HL7MessageNode(name, aliases?): HL7MessageNode;
```

Creates an empty node.

#### Parameters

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

`name`

</td>
<td>

`string`

</td>
<td>

The structure or group name.

</td>
</tr>
<tr>
<td>

`aliases?`

</td>
<td>

`string`[]

</td>
<td>

The names the group has in other versions.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7MessageNode`

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-aliases"></a> `aliases`

</td>
<td>

`string`[]

</td>
<td>

`[]`

</td>
<td>

The names the same group has in other versions of the message: ORU_R01's
`PATIENT_RESULT` is `RESPONSE` in 2.3 (see `is()`).

</td>
</tr>
<tr>
<td>

<a id="property-items"></a> `items`

</td>
<td>

( \| [`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{ \[`field`: `number`\]: `number`; \}\> \| `HL7MessageNode`)[]

</td>
<td>

`[]`

</td>
<td>

The segments and groups the node holds, in order.

</td>
</tr>
<tr>
<td>

<a id="property-name"></a> `name`

</td>
<td>

`string`

</td>
<td>

`''`

</td>
<td>

The structure or group name in the message's version.

</td>
</tr>
</tbody>
</table>

## Methods

### getNode()

```ts
getNode(nodeName, indexOrAfter?): HL7MessageNode | undefined;
```

Returns a child group by name, or by a name it has in another version, so
one lookup works across versions (see `is()`). A node carrying the name
itself is preferred to one known by it as an alias.

#### Parameters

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

`nodeName`

</td>
<td>

`string`

</td>
<td>

The group name.

</td>
</tr>
<tr>
<td>

`indexOrAfter?`

</td>
<td>

`number` \| `HL7MessageNode`

</td>
<td>

Without it, the first matching group is returned.
  With a number, the one at that index among the matching ones (from 0).
  With a node, the next matching one after it.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7MessageNode` \| `undefined`

The group, or `undefined` when there is none.

#### Example

```ts
// Finds the group in a 2.3 message (RESPONSE) and in a 2.5 one (PATIENT_RESULT)
const result = msg.buildStructureTree().getNode('PATIENT_RESULT');
```

***

### getNodeFromLast()

```ts
getNodeFromLast(nodeName, indexOrAfter?): HL7MessageNode | undefined;
```

As `getNode()`, searching from the last item backwards.

#### Parameters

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

`nodeName`

</td>
<td>

`string`

</td>
<td>

The group name.

</td>
</tr>
<tr>
<td>

`indexOrAfter?`

</td>
<td>

`number` \| `HL7MessageNode`

</td>
<td>

An index from the last matching group, or the node
  to search before.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7MessageNode` \| `undefined`

The group, or `undefined` when there is none.

***

### getSegment()

```ts
getSegment(segmentType, indexOrAfter?): 
  | HL7Segment<number, Record<string, any>, {
[field: number]: number;
}>
  | undefined;
```

Returns a segment of the given type among the node's direct items.

#### Parameters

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

`segmentType`

</td>
<td>

`string`

</td>
<td>

The segment ID.

</td>
</tr>
<tr>
<td>

`indexOrAfter?`

</td>
<td>

 \| `number` \| [`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{ \[`field`: `number`\]: `number`; \}\>

</td>
<td>

Without it, the first segment of the type is
  returned. With a number, the one at that index among them (from 0). With
  a segment, the next one of the type after it.

</td>
</tr>
</tbody>
</table>

#### Returns

  \| [`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{
\[`field`: `number`\]: `number`;
\}\>
  \| `undefined`

The segment, or `undefined` when there is none.

***

### getSegmentFromLast()

```ts
getSegmentFromLast(segmentType, indexOrAfter?): 
  | HL7Segment<number, Record<string, any>, {
[field: number]: number;
}>
  | undefined;
```

As `getSegment()`, searching from the last item backwards.

#### Parameters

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

`segmentType`

</td>
<td>

`string`

</td>
<td>

The segment ID.

</td>
</tr>
<tr>
<td>

`indexOrAfter?`

</td>
<td>

 \| `number` \| [`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{ \[`field`: `number`\]: `number`; \}\>

</td>
<td>

An index from the last segment of the type, or the
  segment to search before.

</td>
</tr>
</tbody>
</table>

#### Returns

  \| [`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{
\[`field`: `number`\]: `number`;
\}\>
  \| `undefined`

The segment, or `undefined` when there is none.

***

### is()

```ts
is(name): boolean;
```

Whether this node is the group of the given name: its own name, or one it
has in another version of the message. ORU_R01's `PATIENT_RESULT` is
called `RESPONSE` in 2.3, and is found by either name in every version.

#### Parameters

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

`name`

</td>
<td>

`string`

</td>
<td>

The group name.

</td>
</tr>
</tbody>
</table>

#### Returns

`boolean`
