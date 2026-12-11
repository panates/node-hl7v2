[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7Segment

# HL7Segment\<P, O, C\>

A segment of a message. Segments are created with
`HL7Message.addSegment()` or by parsing.

`P` is the field positions `field()` takes, `O` the object `toObject()`
gives and `assign()` takes, and `C` the component positions of each field.
They are any number and any object, or, for a segment of a message whose
version the compiler knows (`HL7MessageSegment`), what that version defines:
`getSegment('DG1')` of a 2.6 message does not take DG1-2, withdrawn in 2.6.

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-p"></a> `P` *extends* `number`

</td>
<td>

`number`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-o"></a> `O` *extends* `object`

</td>
<td>

`Record`\<`string`, `any`\>

</td>
</tr>
<tr>
<td>

<a id="type-parameter-c"></a> `C` *extends* `object`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

## Constructors

### Constructor

```ts
new HL7Segment<P, O, C>(message, segmentType): HL7Segment<P, O, C>;
```

Creates a segment for the message, with the definition its dictionary has
for `segmentType` (none for an unknown type). The segment is not added to
the message's `segments`.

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

`message`

</td>
<td>

[`HL7Message`](HL7Message.md)\<`any`\>

</td>
<td>

The message the segment belongs to.

</td>
</tr>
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
</tbody>
</table>

#### Returns

`HL7Segment`\<`P`, `O`, `C`\>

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

<a id="property-message"></a> `message`

</td>
<td>

[`HL7Message`](HL7Message.md)\<`any`\>

</td>
<td>

`undefined`

</td>
<td>

The message the segment belongs to.

</td>
</tr>
<tr>
<td>

<a id="property-segmenttype"></a> `segmentType`

</td>
<td>

`string`

</td>
<td>

`''`

</td>
<td>

The segment ID: `'PID'`, `'ZPI'`.

</td>
</tr>
</tbody>
</table>

## Accessors

### definition

#### Get Signature

```ts
get definition(): HL7SegmentDefinition;
```

The segment's definition in the message's dictionary; `{ fields: {} }`
for an unknown segment.

##### Returns

[`HL7SegmentDefinition`](../../hl7v2-dictionary/interfaces/HL7SegmentDefinition.md)

***

### fields

#### Get Signature

```ts
get fields(): HL7Field<number>[];
```

The fields created so far, by position minus one. Positions not reached
are empty slots.

##### Returns

[`HL7Field`](HL7Field.md)\<`number`\>[]

***

### index

#### Get Signature

```ts
get index(): number;
```

The segment's index in `message.segments`; -1 when it is not there.

##### Returns

`number`

***

### sequence

#### Get Signature

```ts
get sequence(): number;
```

The segment's occurrence among its message's segments of its type, from
1: ERL-2's "segment sequence". A segment not in the message yet (one being
parsed) counts as the next one.

##### Returns

`number`

## Methods

### assign()

```ts
assign<T>(object): this;
```

Sets fields from an object shaped as `toObject()` makes it. A field given
is replaced; a field not given is kept; `null` writes HL7's null (`""`);
`undefined` clears the field. MSH-1 and MSH-2 are skipped. See
`assignSegment()`.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T` *extends* `object`

</td>
<td>

`O`

</td>
</tr>
</tbody>
</table>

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

`object`

</td>
<td>

`NoInfer`\<`T`\>

</td>
<td>

The fields to set, by enum member name or field number.

</td>
</tr>
</tbody>
</table>

#### Returns

`this`

The segment, for chaining.

#### Throws

`Error` for a key that is neither an enum member name nor a
  positive integer.

#### Example

```ts
msg.getSegment('PID')!.assign({
  PatientName: [{ FamilyName: { Surname: 'ROE' }, GivenName: 'ANN' }],
  AdministrativeSex: 'F',
});
```

***

### clear()

```ts
clear(): void;
```

Removes every field.

#### Returns

`void`

***

### defineField()

```ts
defineField(position, def): HL7Field;
```

Replaces the field at a position with a new, empty one of the given
definition. Use it to read a Z segment's field as a data type other than
`ST`.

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

`position`

</td>
<td>

`number`

</td>
<td>

The field position, from 1.

</td>
</tr>
<tr>
<td>

`def`

</td>
<td>

[`HL7FieldDefinition`](../../hl7v2-dictionary/interfaces/HL7FieldDefinition.md)

</td>
<td>

The field's definition; type `ST` when `def.type` is empty.

</td>
</tr>
</tbody>
</table>

#### Returns

[`HL7Field`](HL7Field.md)

The new field.

#### Throws

`Error` for a position below 1.

***

### field()

```ts
field<F>(fieldPos): HL7Field<C[F]>;
```

Returns the field at a position, creating it when needed. The field takes
its definition from the segment's; a position the segment does not define
is read as `ST`.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-f"></a> `F` *extends* `number`

</td>
</tr>
</tbody>
</table>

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

`fieldPos`

</td>
<td>

`F`

</td>
<td>

The field position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

[`HL7Field`](HL7Field.md)\<`C`\[`F`\]\>

The field.

#### Throws

`Error` for a position below 1.

#### Example

```ts
const name = pid.field(PIDSegment.PatientName);
name.getValue(1); // family name
```

***

### toHL7String()

```ts
toHL7String(options?): string;
```

Serializes the segment: the segment ID and its fields joined with the
field separator, without trailing empty fields. For MSH, FHS and BHS the
encoding characters (and the truncation character, when set) are written
after the segment ID, as field 2.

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

[`Hl7SegmentSerializeOptions`](../interfaces/Hl7SegmentSerializeOptions.md)

</td>
<td>

Hooks that replace the text of a part.

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

The segment as HL7 text. When `options.serializeSegment` is
  given, its result.

***

### toObject()

```ts
toObject<T>(): T;
```

Returns the segment as a plain object keyed by the field enum's member
names (`PIDSegment.PatientName` gives `PatientName`), typed by the
segment's interface (`PIDObject`). See `segmentToObject()` for the rules.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t-1"></a> `T` *extends* `object`

</td>
<td>

`O`

</td>
</tr>
</tbody>
</table>

#### Returns

`T`

The segment as an object.

#### Example

```ts
const pid = msg.getSegment('PID')!.toObject();
pid.PatientName?.[0]?.GivenName;
```

***

### parse()

```ts
static parse(
   message, 
   input, 
   options?
): HL7Segment;
```

Parses one segment line with the message's delimiters. The segment is not
added to the message. For MSH, FHS and BHS, field 1 is the field separator
and field 2 the encoding characters, kept as text.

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

`message`

</td>
<td>

[`HL7Message`](HL7Message.md)\<`any`\>

</td>
<td>

The message whose delimiters and dictionary are used.

</td>
</tr>
<tr>
<td>

`input`

</td>
<td>

`string`

</td>
<td>

The segment line, without its CR.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Hl7SegmentParseOptions`](../interfaces/Hl7SegmentParseOptions.md)

</td>
<td>

Parse options.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Segment`

The segment.

#### Throws

`HL7Error` with code 102, with `options.strict`, for a value its
  data type cannot read.
