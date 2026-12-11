[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / Hl7Component

# Hl7Component

A component of a field repetition. A component of a primitive data type
holds one value; a component of a composite data type holds sub-components.
For a field of a primitive type, the field's single value is its
component 1.

## Constructors

### Constructor

```ts
new Hl7Component(
   repetition, 
   position, 
   def
): Hl7Component;
```

Creates an empty component. Components are normally created by
`HL7Repetition.component()`.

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

`repetition`

</td>
<td>

[`HL7Repetition`](HL7Repetition.md)

</td>
<td>

The repetition the component belongs to.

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

The component's position, from 1.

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

The component's definition.

</td>
</tr>
</tbody>
</table>

#### Returns

`Hl7Component`

#### Throws

`Error` when the dictionary has no data type `def.type`.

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

The component's position, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-repetition"></a> `repetition`

</td>
<td>

`readonly`

</td>
<td>

[`HL7Repetition`](HL7Repetition.md)

</td>
<td>

The repetition the component belongs to.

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

The component's definition, from the field's data type.

##### Returns

[`HL7FieldDefinition`](../../hl7v2-dictionary/interfaces/HL7FieldDefinition.md)

***

### field

#### Get Signature

```ts
get field(): HL7Field;
```

The repetition's field.

##### Returns

[`HL7Field`](HL7Field.md)

***

### isPrimitive

#### Get Signature

```ts
get isPrimitive(): boolean;
```

Whether the component's data type has no components.

##### Returns

`boolean`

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

***

### subComponents

#### Get Signature

```ts
get subComponents(): Hl7SubComponent[] | undefined;
```

The sub-components created so far; `undefined` for a primitive component.

##### Returns

[`Hl7SubComponent`](Hl7SubComponent.md)[] \| `undefined`

***

### typeDef

#### Get Signature

```ts
get typeDef(): HL7DataTypeDefinition;
```

The definition of the component's data type.

##### Returns

[`HL7DataTypeDefinition`](../../hl7v2-dictionary/interfaces/HL7DataTypeDefinition.md)

## Methods

### clear()

```ts
clear(): void;
```

Removes the component's value (and any further sub-components of a
primitive component) or its sub-components.

#### Returns

`void`

***

### fromHL7String()

```ts
fromHL7String(value, options?): void;
```

Replaces the component's content with HL7 text, unescaped and decoded by
its data type. Without `options.strict`, a value the type cannot read is
kept as text.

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

The component as HL7 text.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Hl7ComponentParseOptions`](../interfaces/Hl7ComponentParseOptions.md)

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

`HL7Error` with code 102 and the location (segment, sequence,
  field, component, repetition), with `options.strict`, for a value its
  data type cannot read.

***

### getDate()

```ts
getDate(subComponent?): Date | undefined;
```

Returns the value as a `Date`, for a DT, DTM or TS value (see
`parseHL7DateTime()`): read in its offset, or as local time without one.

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

`subComponent?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1. Default 1.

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
getValue(subComponent?): any;
```

Returns the value of the component, or of a sub-component. For a
primitive component, sub-component 1 is the value itself; a further
sub-component is one received after it, returned unescaped.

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

`subComponent?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1. Default 1.

</td>
</tr>
</tbody>
</table>

#### Returns

`any`

The value, or `undefined` when there is none.

***

### isEmpty()

```ts
isEmpty(): boolean;
```

Whether the component has no value.

#### Returns

`boolean`

***

### setValue()

```ts
setValue(value, subComponent?): this;
```

Sets the value of the component, or of a sub-component. For a primitive
component, setting sub-component 1 drops any further sub-components it
has.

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

`subComponent?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1. Default 1.

</td>
</tr>
</tbody>
</table>

#### Returns

`this`

The component, for chaining.

#### Example

```ts
pid.field(PIDSegment.PatientName).comp(1).setValue('DOE', 1); // XPN.1 FN.1 surname
```

***

### subcomp()

```ts
subcomp(position): Hl7SubComponent;
```

Returns the sub-component at a position. For a composite component it is
created when needed. A primitive component (of a primitive field or of a
composite one) holds its value as sub-component 1: `subcomp(1)` returns
it. Read and write its further sub-components with `getValue(n)` and
`setValue(value, n)`.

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

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Hl7SubComponent`](Hl7SubComponent.md)

The sub-component.

#### Throws

`Error` for a position below 1, and for any position but 1 of a
  primitive component.

***

### toHL7String()

```ts
toHL7String(options?): any;
```

Serializes the component: the value encoded by its data type and escaped,
or the sub-components joined with the sub-component separator. `null` is
written as `""`.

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

[`Hl7ComponentSerializeOptions`](../interfaces/Hl7ComponentSerializeOptions.md)

</td>
<td>

Hooks that replace the text of a part.

</td>
</tr>
</tbody>
</table>

#### Returns

`any`

The component as HL7 text. When `options.serializeComponent` is
  given, its result.

***

### \[toStringTag\]()

```ts
[toStringTag](): any;
```

Returns the component as HL7 text (see `toHL7String()`).

#### Returns

`any`
