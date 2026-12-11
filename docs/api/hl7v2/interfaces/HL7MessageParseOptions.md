[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7MessageParseOptions

# HL7MessageParseOptions

Options of `HL7Message.parse()` and `HL7BatchFile.parse()`.

## Extends

- [`Hl7SegmentParseOptions`](Hl7SegmentParseOptions.md)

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

The character set a Buffer is decoded with when MSH-18 is empty or names
one this library does not know: an HL7 table 0211 value or an iconv-lite
encoding name. Default: UTF-8, which reads ASCII as well.

</td>
</tr>
<tr>
<td>

<a id="property-dictionaries"></a> `dictionaries?`

</td>
<td>

`Record`\<`string`, [`HL7Dictionary`](../../hl7v2-dictionary/classes/HL7Dictionary.md)\>

</td>
<td>

Dictionaries to read the message with, by version (used by the static
`parse()`). They replace the defaults of `hl7v2-dictionary` for their
versions only; a version the map does not have takes the default
dictionary.

</td>
</tr>
<tr>
<td>

<a id="property-strict"></a> `strict?`

</td>
<td>

`boolean`

</td>
<td>

Throw an `HL7Error` with code 102 for a value its data type cannot read,
instead of keeping it as text. Default `false`.

</td>
</tr>
</tbody>
</table>
