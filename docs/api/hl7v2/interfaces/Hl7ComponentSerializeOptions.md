[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / Hl7ComponentSerializeOptions

# Hl7ComponentSerializeOptions

Options of `Hl7Component.toHL7String()`.

## Extends

- [`Hl7SubComponentSerializeOptions`](Hl7SubComponentSerializeOptions.md)

## Extended by

- [`HL7RepetitionSerializeOptions`](HL7RepetitionSerializeOptions.md)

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
