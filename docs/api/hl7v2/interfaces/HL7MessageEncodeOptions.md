[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7MessageEncodeOptions

# HL7MessageEncodeOptions

Options of `HL7Message.toBuffer()`.

## Extends

- [`HL7MessageSerializeOptions`](HL7MessageSerializeOptions.md)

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

<a id="property-defaultcharset"></a> `defaultCharset?`

</td>
<td>

`string`

</td>
<td>

The character set used when MSH-18 names one this library does not know.
Default UTF-8.

</td>
</tr>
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

<a id="property-serializefield"></a> `serializeField?`

</td>
<td>

(`field`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a field's text. Called with the field and the text it serializes
to; returns the text to write.

</td>
</tr>
<tr>
<td>

<a id="property-serializesegment"></a> `serializeSegment?`

</td>
<td>

(`segment`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a segment's text. Called by `HL7Segment.toHL7String()` with the
segment and its text; returns the text to write.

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
