[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7Repetition

# HL7Repetition\<K\>

One repetition of a field. `K` is the field's component positions (see
`HL7Field`).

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
new HL7Repetition<K>(field): HL7Repetition<K>;
```

Creates an empty repetition. Repetitions are normally created by
`HL7Field.repetition()` and `HL7Field.add()`.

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

`field`

</td>
<td>

[`HL7Field`](HL7Field.md)\<`any`\>

</td>
<td>

The field the repetition belongs to.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Repetition`\<`K`\>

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

<a id="property-field"></a> `field`

</td>
<td>

`readonly`

</td>
<td>

[`HL7Field`](HL7Field.md)\<`any`\>

</td>
<td>

The field the repetition belongs to.

</td>
</tr>
</tbody>
</table>

## Accessors

### components

#### Get Signature

```ts
get components(): Hl7Component[] | undefined;
```

The components created so far, by position minus one.

##### Returns

[`Hl7Component`](Hl7Component.md)[] \| `undefined`

***

### index

#### Get Signature

```ts
get index(): number;
```

The repetition's index in the field, from 0.

##### Returns

`number`

***

### message

#### Get Signature

```ts
get message(): HL7Message;
```

The field's message.

##### Returns

[`HL7Message`](HL7Message.md)

***

### segment

#### Get Signature

```ts
get segment(): HL7Segment;
```

The field's segment.

##### Returns

[`HL7Segment`](HL7Segment.md)

## Methods

### clear()

```ts
clear(): void;
```

Removes every component.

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
component(position?): Hl7Component;
```

Returns the component at a position, creating it when needed. A position
the data type does not define is read as `ST`, except position 1 of a
primitive field, which takes the field's own definition.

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

`position?`

</td>
<td>

`K`

</td>
<td>

The component position, from 1. Default 1.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Hl7Component`](Hl7Component.md)

The component.

#### Throws

`Error` for a position below 1.

***

### fromHL7String()

```ts
fromHL7String(value, options?): void;
```

Replaces the repetition's content with HL7 text, split at the component
separator.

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

The repetition as HL7 text.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`HL7RepetitionParseOptions`](../interfaces/HL7RepetitionParseOptions.md)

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

Returns the value of a component or sub-component as a `Date`, for a DT,
DTM or TS value (see `parseHL7DateTime()`): read in its offset, or as
local time without one.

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

Returns the value of a component, or of one of its sub-components.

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
const ids = pid.field(PIDSegment.PatientIdentifierList);
ids.rep(1).getValue(1); // ID number of the second identifier
```

***

### isEmpty()

```ts
isEmpty(): boolean;
```

Whether every component is empty.

#### Returns

`boolean`

***

### setValue()

```ts
setValue(
   value, 
   component?, 
   subComponent?
): this;
```

Sets the value of a component, or of one of its sub-components, creating
them when needed (see `HL7Field.setValue()`).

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

`this`

The repetition, for chaining.

#### Example

```ts
pid.field(PIDSegment.PatientIdentifierList).rep(1).setValue('67890', 1).setValue('PI', 5);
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

Returns a sub-component of a component (see `Hl7Component.subcomp()`).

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

Serializes the repetition: the components joined with the component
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

[`HL7RepetitionSerializeOptions`](../interfaces/HL7RepetitionSerializeOptions.md)

</td>
<td>

Hooks that replace the text of a part.

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

The repetition as HL7 text.

***

### \[toStringTag\]()

```ts
[toStringTag](): string;
```

Returns the repetition as HL7 text (see `toHL7String()`).

#### Returns

`string`
