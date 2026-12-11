[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7RepetitionParseOptions

# HL7RepetitionParseOptions

Options of `HL7Repetition.fromHL7String()`.

## Extends

- [`Hl7ComponentParseOptions`](Hl7ComponentParseOptions.md)

## Extended by

- [`Hl7FieldParseOptions`](Hl7FieldParseOptions.md)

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
