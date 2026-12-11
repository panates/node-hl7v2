[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7Batch

# HL7Batch

A batch (HL7 batch protocol): its BHS and BTS, and the messages between
them.

## Constructors

### Constructor

```ts
new HL7Batch(): HL7Batch;
```

#### Returns

`HL7Batch`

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

<a id="property-header"></a> `header?`

</td>
<td>

[`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{ \[`field`: `number`\]: `number`; \}\>

</td>
<td>

`undefined`

</td>
<td>

The BHS segment.

</td>
</tr>
<tr>
<td>

<a id="property-messages"></a> `messages`

</td>
<td>

[`HL7Message`](HL7Message.md)\<[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)\>[]

</td>
<td>

`[]`

</td>
<td>

The messages, in order.

</td>
</tr>
<tr>
<td>

<a id="property-trailer"></a> `trailer?`

</td>
<td>

[`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{ \[`field`: `number`\]: `number`; \}\>

</td>
<td>

`undefined`

</td>
<td>

The BTS segment.

</td>
</tr>
</tbody>
</table>

## Methods

### toHL7String()

```ts
toHL7String(): string;
```

Returns the batch as HL7 text: BHS, the messages, BTS, joined with CR,
with no CR after the last. BTS-1 is set to the number of messages. When
there is a header but no trailer, a BTS is written; when there is neither,
only the messages.

#### Returns

`string`

***

### create()

```ts
static create(version?): HL7Batch;
```

Creates a batch with a BHS, BHS-7 (batch creation date/time) set to now,
and a BTS.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`version?`

</td>
<td>

`string`

</td>
<td>

`'2.5'`

</td>
<td>

The version the header and trailer are read with.
  Default `'2.5'`.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Batch`

The new batch.
