[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7RepetitionSerializeOptions

# HL7RepetitionSerializeOptions

Options of `HL7Repetition.toHL7String()`. A repetition has no hook of its own.

## Extends

- [`Hl7ComponentSerializeOptions`](Hl7ComponentSerializeOptions.md)

## Extended by

- [`Hl7FieldSerializeOptions`](Hl7FieldSerializeOptions.md)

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

<a id="property-serializecomponent"></a> `serializeComponent?`

</td>
<td>

(`component`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a component's text. Called with the component and the text it
serializes to; returns the text to write.

</td>
</tr>
<tr>
<td>

<a id="property-serializesubcomponent"></a> `serializeSubComponent?`

</td>
<td>

(`subComponent`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a sub-component's text. Called for sub-components of composite
components, with the sub-component and the text it serializes to; returns
the text to write.

</td>
</tr>
</tbody>
</table>
