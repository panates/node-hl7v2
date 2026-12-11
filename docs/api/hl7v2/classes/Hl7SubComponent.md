[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / Hl7SubComponent

# Hl7SubComponent

A sub-component of a composite component: the smallest unit of a message.
A primitive component also keeps its value in one, as sub-component 1.

## Constructors

### Constructor

```ts
new Hl7SubComponent(
   component, 
   position, 
   def
): Hl7SubComponent;
```

Creates an empty sub-component. Sub-components are normally created by
`Hl7Component.subcomp()`.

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

`component`

</td>
<td>

[`Hl7Component`](Hl7Component.md)

</td>
<td>

The component the sub-component belongs to.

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

The sub-component's position, from 1.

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

The sub-component's definition.

</td>
</tr>
</tbody>
</table>

#### Returns

`Hl7SubComponent`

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

<a id="property-component"></a> `component`

</td>
<td>

`readonly`

</td>
<td>

[`Hl7Component`](Hl7Component.md)

</td>
<td>

The component the sub-component belongs to.

</td>
</tr>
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

The sub-component's position, from 1.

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

The sub-component's definition.

##### Returns

[`HL7FieldDefinition`](../../hl7v2-dictionary/interfaces/HL7FieldDefinition.md)

***

### field

#### Get Signature

```ts
get field(): HL7Field;
```

The component's field.

##### Returns

[`HL7Field`](HL7Field.md)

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

### typeDef

#### Get Signature

```ts
get typeDef(): HL7DataTypeDefinition;
```

The definition of its data type.

##### Returns

[`HL7DataTypeDefinition`](../../hl7v2-dictionary/interfaces/HL7DataTypeDefinition.md)

***

### value

#### Get Signature

```ts
get value(): any;
```

The value. Setting it decodes it by the data type, unless it is `null` or
`undefined`; `null` is HL7's null.

##### Returns

`any`

#### Set Signature

```ts
set value(value): void;
```

Sets the value, decoded by the data type unless it is `null` or
`undefined`. `null` is HL7's null.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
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
</tr>
</tbody>
</table>

##### Returns

`void`

## Methods

### fromHL7String()

```ts
fromHL7String(value, options?): void;
```

Replaces the value with HL7 text, unescaped and decoded by the data type.
Without `options.strict`, a value the type cannot read is kept as text.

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

The sub-component as HL7 text.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Hl7SubComponentParseOptions`](../interfaces/Hl7SubComponentParseOptions.md)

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

`HL7Error` with code 102 and its location, with `options.strict`,
  for a value its data type cannot read.

***

### isEmpty()

```ts
isEmpty(): boolean;
```

Whether there is no value: none set, or an empty string.

#### Returns

`boolean`

***

### toHL7String()

```ts
toHL7String(options?): string;
```

Serializes the value, encoded by its data type and escaped; `null` as
`""`.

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

[`Hl7SubComponentSerializeOptions`](../interfaces/Hl7SubComponentSerializeOptions.md)

</td>
<td>

Hooks that replace the text of a part.

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

The sub-component as HL7 text. When
  `options.serializeSubComponent` is given, its result.

***

### \[toStringTag\]()

```ts
[toStringTag](): string;
```

Returns the sub-component as HL7 text (see `toHL7String()`).

#### Returns

`string`
