[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7Field

# HL7Field\<K\>

A field of a segment: one or more repetitions. Methods without a repetition
argument act on the first repetition.

`K` is the component positions `comp()`, `getValue()`, `setValue()` and
`getDate()` take: any number, or, for a field of a message whose version the
compiler knows, those of the field's data type in that version (a
primitive's only position is 1).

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

<a id="type-parameter-k"></a> `K` *extends* `number`

</td>
<td>

`number`

</td>
</tr>
</tbody>
</table>

## Constructors

### Constructor

```ts
new HL7Field<K>(
   segment, 
   position, 
   def
): HL7Field<K>;
```

Creates an empty field. Fields are normally created by
`HL7Segment.field()`.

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

`segment`

</td>
<td>

[`HL7Segment`](HL7Segment.md)

</td>
<td>

The segment the field belongs to.

</td>
</tr>
<tr>
<td>

`position`

</td>
<td>

`number`

</td>
<td>

The field's position, from 1.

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

The field's definition.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Field`\<`K`\>

#### Throws

`Error` when the message's dictionary has no data type `def.type`.

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Modifier</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-position"></a> `position`

</td>
<td>

`readonly`

</td>
<td>

`number`

</td>
<td>

The field's position in the segment, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-segment"></a> `segment`

</td>
<td>

`readonly`

</td>
<td>

[`HL7Segment`](HL7Segment.md)

</td>
<td>

The segment the field belongs to.

</td>
</tr>
</tbody>
</table>

## Accessors

### definition

#### Get Signature

```ts
get definition(): HL7FieldDefinition;
```

The field's definition: data type, optionality, repetitions, length, table.

##### Returns

[`HL7FieldDefinition`](../../hl7v2-dictionary/interfaces/HL7FieldDefinition.md)

***

### isPrimitive

#### Get Signature

```ts
get isPrimitive(): boolean;
```

Whether the field's data type has no components.

##### Returns

`boolean`

***

### message

#### Get Signature

```ts
get message(): HL7Message;
```

The segment's message.

##### Returns

[`HL7Message`](HL7Message.md)

***

### repetitions

#### Get Signature

```ts
get repetitions(): HL7Repetition<K>[];
```

The repetitions.

##### Returns

[`HL7Repetition`](HL7Repetition.md)\<`K`\>[]

***

### typeDef

#### Get Signature

```ts
get typeDef(): HL7DataTypeDefinition;
```

The definition of the field's data type.

##### Returns

[`HL7DataTypeDefinition`](../../hl7v2-dictionary/interfaces/HL7DataTypeDefinition.md)

## Methods

### add()

```ts
add(): HL7Repetition<K>;
```

Adds an empty repetition at the end.

#### Returns

[`HL7Repetition`](HL7Repetition.md)\<`K`\>

The new repetition.

***

### clear()

```ts
clear(): void;
```

Removes every repetition.

#### Returns

`void`

***

### comp()

```ts
comp(position): Hl7Component;
```

Alias of `component()`.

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

`K`

</td>
<td>

The component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Hl7Component`](Hl7Component.md)

***

### component()

```ts
component(position): Hl7Component;
```

Returns a component of the first repetition, creating both when needed.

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

`K`

</td>
<td>

The component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Hl7Component`](Hl7Component.md)

The component.

***

### fromHL7String()

```ts
fromHL7String(value, options?): void;
```

Replaces the field's content with HL7 text, split at the message's
repetition separator.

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

`value`

</td>
<td>

`string`

</td>
<td>

The field as HL7 text.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Hl7FieldParseOptions`](../interfaces/Hl7FieldParseOptions.md)

</td>
<td>

Parse options.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

`HL7Error` with code 102, with `options.strict`, for a value its
  data type cannot read.

***

### getDate()

```ts
getDate(component?, subComponent?): Date | undefined;
```

Returns the value of a component or sub-component of the first repetition
as a `Date`, for a DT, DTM or TS value (see `parseHL7DateTime()`): read in
its offset, or as local time without one.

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

`component?`

</td>
<td>

`K`

</td>
<td>

The component position, from 1. Default 1.

</td>
</tr>
<tr>
<td>

`subComponent?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

`Date` \| `undefined`

The date, or `undefined` when the value is empty.

#### Throws

`TypeError` for a value that is not a valid HL7 date/time.

***

### getValue()

```ts
getValue(component?, subComponent?): any;
```

Returns the value of a component, or of one of its sub-components, in the
first repetition. Values are decoded by their data type: an `NM` or `SI`
value is a number, a date/time is kept as its HL7 text.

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

`component?`

</td>
<td>

`K`

</td>
<td>

The component position, from 1. Default 1.

</td>
</tr>
<tr>
<td>

`subComponent?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

`any`

The value, or `undefined` when there is none.

#### Example

```ts
const name = pid.field(PIDSegment.PatientName);
name.getValue(); // family name: component 1, its first sub-component
name.getValue(2); // given name
```

***

### isEmpty()

```ts
isEmpty(): boolean;
```

Whether every repetition is empty.

#### Returns

`boolean`

***

### rep()

```ts
rep(repetitionIndex?): HL7Repetition<K>;
```

Alias of `repetition()`.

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

`repetitionIndex?`

</td>
<td>

`number`

</td>
<td>

`0`

</td>
<td>

The index, from 0. Default 0.

</td>
</tr>
</tbody>
</table>

#### Returns

[`HL7Repetition`](HL7Repetition.md)\<`K`\>

***

### repetition()

```ts
repetition(repetitionIndex?): HL7Repetition<K>;
```

Returns the repetition at an index, adding empty repetitions up to it
when needed.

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

`repetitionIndex?`

</td>
<td>

`number`

</td>
<td>

`0`

</td>
<td>

The index, from 0. Default 0.

</td>
</tr>
</tbody>
</table>

#### Returns

[`HL7Repetition`](HL7Repetition.md)\<`K`\>

The repetition.

#### Example

```ts
pid.field(PIDSegment.PatientIdentifierList).repetition(1).setValue('67890', 1);
```

***

### setValue()

```ts
setValue(
   value, 
   component?, 
   subComponent?
): any;
```

Sets the value of a component, or of one of its sub-components, in the
first repetition, creating them when needed. The value is a value, not
HL7 text: delimiters in it are escaped when written (`setValue('DOE^JOHN')`
writes `DOE\S\JOHN`). `null` writes HL7's null (`""`); a `Date` is
written in the data type's format.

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

`value`

</td>
<td>

`any`

</td>
<td>

The value.

</td>
</tr>
<tr>
<td>

`component?`

</td>
<td>

`K`

</td>
<td>

The component position, from 1. Default 1.

</td>
</tr>
<tr>
<td>

`subComponent?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

`any`

The first repetition.

#### Example

```ts
const name = pid.field(PIDSegment.PatientName);
name.setValue('DOE', 1);
name.setValue('JOHN', 2);
```

***

### subcomp()

```ts
subcomp(componentPos, subComponentPos): Hl7SubComponent;
```

Alias of `subComponent()`.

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

`componentPos`

</td>
<td>

`K`

</td>
<td>

The component position, from 1.

</td>
</tr>
<tr>
<td>

`subComponentPos`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Hl7SubComponent`](Hl7SubComponent.md)

***

### subComponent()

```ts
subComponent(componentPos, subComponentPos): Hl7SubComponent;
```

Returns a sub-component of a component of the first repetition. A
primitive component has only sub-component 1, its value (see
`Hl7Component.subcomp()`).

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

`componentPos`

</td>
<td>

`K`

</td>
<td>

The component position, from 1.

</td>
</tr>
<tr>
<td>

`subComponentPos`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Hl7SubComponent`](Hl7SubComponent.md)

The sub-component.

#### Throws

`Error` for a position the component cannot have.

***

### toHL7String()

```ts
toHL7String(options?): string;
```

Serializes the field: the repetitions joined with the repetition
separator, without trailing empty ones.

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

[`Hl7FieldSerializeOptions`](../interfaces/Hl7FieldSerializeOptions.md)

</td>
<td>

Hooks that replace the text of a part.

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

The field as HL7 text. When `options.serializeField` is given,
  its result.

***

### \[toStringTag\]()

```ts
[toStringTag](): string;
```

Returns the field as HL7 text (see `toHL7String()`).

#### Returns

`string`
