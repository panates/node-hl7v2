[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7BatchFile

# HL7BatchFile

A batch file: its FHS and FTS, and the batches between them, as
`[FHS] { [BHS] { MSH ... } [BTS] } [FTS]`. A file with no FHS, no BHS, or
neither (bare messages one after another) is read too. The whole file is
one character set: its byte order mark's, or the first message's MSH-18.

## Constructors

### Constructor

```ts
new HL7BatchFile(): HL7BatchFile;
```

#### Returns

`HL7BatchFile`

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

<a id="property-batches"></a> `batches`

</td>
<td>

[`HL7Batch`](HL7Batch.md)[]

</td>
<td>

`[]`

</td>
<td>

The batches, in order.

</td>
</tr>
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

The FHS segment.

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

The FTS segment.

</td>
</tr>
</tbody>
</table>

## Accessors

### messages

#### Get Signature

```ts
get messages(): HL7Message<HL7Version>[];
```

Every message of every batch, in order

##### Returns

[`HL7Message`](HL7Message.md)\<[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)\>[]

## Methods

### toBuffer()

```ts
toBuffer(options?): Buffer;
```

Returns `toHL7String()` encoded with the first message's character set, as
`HL7Message.toBuffer()` encodes (see `encodeHL7String()`).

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

`options?`

</td>
<td>

\{ `defaultCharset?`: `string`; \}

</td>
<td>

`defaultCharset`: the character set used when the first
  message's is one this library does not know. Default UTF-8.

</td>
</tr>
<tr>
<td>

`options.defaultCharset?`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Returns

`Buffer`

The encoded file.

***

### toHL7String()

```ts
toHL7String(): string;
```

Returns the file as HL7 text: FHS, the batches, FTS, joined with CR,
ending with a CR. FTS-1 is set to the number of batches. When there is a
header but no trailer, an FTS is written.

#### Returns

`string`

***

### create()

```ts
static create(version?): HL7BatchFile;
```

Creates a file with an FHS, FHS-7 (file creation date/time) set to now,
and an FTS.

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

`HL7BatchFile`

The new file.

#### Example

```ts
const file = HL7BatchFile.create();
const batch = HL7Batch.create();
batch.messages.push(message1, message2);
file.batches.push(batch);
fs.writeFileSync('out.hl7', file.toBuffer());
```

***

### parse()

```ts
static parse(input, options?): HL7BatchFile;
```

Reads a batch file, a single batch, or bare messages one after another.

A `Buffer` is decoded with its byte order mark, or with the character set
the first message's MSH-18 names (`options.defaultCharset` when it is
unknown). MLLP framing characters are removed. Lines may end with CR,
CR LF, or (with no CR in the input) LF. Messages outside a BHS/BTS pair
are put in a batch with no header. Each message is parsed with
`HL7Message.parse(text, options)`. The FHS, BHS, BTS and FTS segments are
read in the first message's version.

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

`input`

</td>
<td>

`string` \| `Buffer`\<`ArrayBufferLike`\>

</td>
<td>

The file as a string or a `Buffer`.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`HL7MessageParseOptions`](../interfaces/HL7MessageParseOptions.md)

</td>
<td>

Parse options for each message.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7BatchFile`

The file.

#### Throws

`HL7Error` with code 100 and `line` for an FHS after the start, a
  BTS without a batch, or a segment outside a message; any error
  `HL7Message.parse()` throws for a message.

#### Example

```ts
const file = HL7BatchFile.parse(fs.readFileSync('results.hl7'));
for (const message of file.messages) store(message);
```
