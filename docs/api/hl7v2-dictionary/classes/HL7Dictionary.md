[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7Dictionary

# HL7Dictionary

The definitions of one HL7 version: segments, data types, message
structures and tables. The dictionaries in `dictionaries` and those
`buildDictionary()` returns are instances of it.

Definitions from the generated data are frozen and may be shared with other
versions. Change a dictionary through `extend()`, `overwriteSegments()`,
`overwriteTypes()` or `overwriteTables()`, which copy what they change.

## Constructors

### Constructor

```ts
new HL7Dictionary(args): HL7Dictionary;
```

Creates a dictionary from the given records, taken as they are (no copy).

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

`args`

</td>
<td>

\{ `messages?`: `Record`\<`string`, [`HL7MessageDefinition`](../interfaces/HL7MessageDefinition.md)\>; `segments?`: `Record`\<`string`, [`HL7SegmentDefinition`](../interfaces/HL7SegmentDefinition.md)\>; `tables?`: `Record`\<`number`, [`HL7TableDefinition`](../interfaces/HL7TableDefinition.md)\>; `types?`: `Record`\<`string`, [`HL7DataTypeDefinition`](../interfaces/HL7DataTypeDefinition.md)\>; `version?`: [`HL7Version`](../type-aliases/HL7Version.md); \}

</td>
<td>

`version` defaults to `'2.1'`; every record defaults to an
  empty object.

</td>
</tr>
<tr>
<td>

`args.messages?`

</td>
<td>

`Record`\<`string`, [`HL7MessageDefinition`](../interfaces/HL7MessageDefinition.md)\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.segments?`

</td>
<td>

`Record`\<`string`, [`HL7SegmentDefinition`](../interfaces/HL7SegmentDefinition.md)\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.tables?`

</td>
<td>

`Record`\<`number`, [`HL7TableDefinition`](../interfaces/HL7TableDefinition.md)\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.types?`

</td>
<td>

`Record`\<`string`, [`HL7DataTypeDefinition`](../interfaces/HL7DataTypeDefinition.md)\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.version?`

</td>
<td>

[`HL7Version`](../type-aliases/HL7Version.md)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Dictionary`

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

<a id="property-messages"></a> `messages`

</td>
<td>

`Record`\<`string`, [`HL7MessageDefinition`](../interfaces/HL7MessageDefinition.md)\>

</td>
<td>

Message structure definitions, by structure (`ADT_A01`) and by trigger
event (`ADT_A04`). An event is the very definition object of the structure
the standard assigns it: `messages.ADT_A04 === messages.ADT_A01`.

</td>
</tr>
<tr>
<td>

<a id="property-segments"></a> `segments`

</td>
<td>

`Record`\<`string`, [`HL7SegmentDefinition`](../interfaces/HL7SegmentDefinition.md)\>

</td>
<td>

Segment definitions by segment ID (`PID`, `OBX`)

</td>
</tr>
<tr>
<td>

<a id="property-tables"></a> `tables`

</td>
<td>

`Record`\<`number`, [`HL7TableDefinition`](../interfaces/HL7TableDefinition.md)\>

</td>
<td>

HL7 tables by number (1 is Administrative Sex). One set serves every version.

</td>
</tr>
<tr>
<td>

<a id="property-types"></a> `types`

</td>
<td>

`Record`\<`string`, [`HL7DataTypeDefinition`](../interfaces/HL7DataTypeDefinition.md)\>

</td>
<td>

Data type definitions by name (`XPN`, `CWE`, `ST`)

</td>
</tr>
<tr>
<td>

<a id="property-version"></a> `version`

</td>
<td>

[`HL7Version`](../type-aliases/HL7Version.md)

</td>
<td>

The HL7 version the dictionary represents

</td>
</tr>
</tbody>
</table>

## Methods

### extend()

```ts
extend(args): HL7Dictionary;
```

Creates a new dictionary with this one's definitions and the given ones
merged over them. This dictionary is not changed.

The given segments, types and tables are deep-merged over the existing
definitions of the same name, or added; the given messages replace or add
whole message definitions. Only the definitions named in `args` are
copied: every other definition is shared, unchanged, with this dictionary.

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

`args`

</td>
<td>

\{ `messages?`: `Record`\<`string`, [`HL7MessageDefinition`](../interfaces/HL7MessageDefinition.md)\>; `segments?`: `Record`\<`string`, `DeeperPartial`\<[`HL7SegmentDefinition`](../interfaces/HL7SegmentDefinition.md)\>\>; `tables?`: `Record`\<`number`, `DeeperPartial`\<[`HL7TableDefinition`](../interfaces/HL7TableDefinition.md)\>\>; `types?`: `Record`\<`string`, `DeeperPartial`\<[`HL7DataTypeDefinition`](../interfaces/HL7DataTypeDefinition.md)\>\>; `version?`: [`HL7Version`](../type-aliases/HL7Version.md); \}

</td>
<td>

The definitions to merge. `version` defaults to this
  dictionary's version.

</td>
</tr>
<tr>
<td>

`args.messages?`

</td>
<td>

`Record`\<`string`, [`HL7MessageDefinition`](../interfaces/HL7MessageDefinition.md)\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.segments?`

</td>
<td>

`Record`\<`string`, `DeeperPartial`\<[`HL7SegmentDefinition`](../interfaces/HL7SegmentDefinition.md)\>\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.tables?`

</td>
<td>

`Record`\<`number`, `DeeperPartial`\<[`HL7TableDefinition`](../interfaces/HL7TableDefinition.md)\>\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.types?`

</td>
<td>

`Record`\<`string`, `DeeperPartial`\<[`HL7DataTypeDefinition`](../interfaces/HL7DataTypeDefinition.md)\>\>

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.version?`

</td>
<td>

[`HL7Version`](../type-aliases/HL7Version.md)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Dictionary`

The new dictionary

#### Example

```ts
const custom = dictionaries[HL7Version.v2_5].extend({
  segments: { PID: { fields: { 1: { desc: 'Overridden Description' } } } },
  tables: { 1: { values: { X: 'Non-binary' } } },
});
custom.tableValue(1, 'X'); // 'Non-binary'
dictionaries['2.5'].tableValue(1, 'X'); // undefined
```

***

### overwriteSegments()

```ts
overwriteSegments(segmentsDefs): void;
```

Deep-merges the given definitions over this dictionary's segments, in
place. Each named segment is copied first and the copy replaces it in this
dictionary alone, so a definition shared with other versions is not
changed. A segment not defined yet is added.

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

`segmentsDefs`

</td>
<td>

`Record`\<`string`, `DeeperPartial`\<[`HL7SegmentDefinition`](../interfaces/HL7SegmentDefinition.md)\>\>

</td>
<td>

Segment definitions by segment ID; every property is
  optional

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
const dict = buildDictionary(HL7Version.v2_5);
dict.overwriteSegments({
  PID: { fields: { 1: { desc: 'New Description' } } },
});
```

***

### overwriteTables()

```ts
overwriteTables(tableDefs): void;
```

Deep-merges table definitions over this dictionary's, in place: a
user-defined table's local codes, or codes a site adds. Each table changed
is copied first, so a table shared with other dictionaries is not changed.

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

`tableDefs`

</td>
<td>

`Record`\<`number`, `DeeperPartial`\<[`HL7TableDefinition`](../interfaces/HL7TableDefinition.md)\>\>

</td>
<td>

Table definitions by number; every property is optional

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
dict.overwriteTables({ 1: { values: { X: 'Non-binary' } } });
dict.tableValue(1, 'X'); // 'Non-binary'
```

***

### overwriteTypes()

```ts
overwriteTypes(typeDefs): void;
```

Deep-merges the given definitions over this dictionary's data types, in
place, copying each one it changes as `overwriteSegments()` does. A type
not defined yet is added.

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

`typeDefs`

</td>
<td>

`Record`\<`string`, `DeeperPartial`\<[`HL7DataTypeDefinition`](../interfaces/HL7DataTypeDefinition.md)\>\>

</td>
<td>

Data type definitions by name; every property is
  optional

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
dict.overwriteTypes({ ST: { desc: 'String Data Type' } });
```

***

### tableValue()

```ts
tableValue(table, code): string | undefined;
```

The text of a code in a table. A user-defined table (an `IS` field's, such
as 0010) carries no values the standard gives.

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

`table`

</td>
<td>

`number`

</td>
<td>

The table number (1 is Administrative Sex)

</td>
</tr>
<tr>
<td>

`code`

</td>
<td>

`string`

</td>
<td>

The code to look up

</td>
</tr>
</tbody>
</table>

#### Returns

`string` \| `undefined`

The code's text; `undefined` when the table or the code is not
  defined

#### Example

```ts
dict.tableValue(1, 'F'); // 'Female'
dict.tableValue(10, 'X'); // undefined
```
