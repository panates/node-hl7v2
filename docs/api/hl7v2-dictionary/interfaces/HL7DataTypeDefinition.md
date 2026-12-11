[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7DataTypeDefinition

# HL7DataTypeDefinition

A data type definition. The dictionary attaches value conversions by type
name in every version: `DT` (`toHL7Date()`), `DTM` (`toHL7DateTime()`) and
`TM` (`toHL7Time()`) as both `decode` and `encode`; 2.1's `TS`, a primitive
there, gets DTM's; `NM` (`toHL7Number()`) and `SI` (`toHL7SequenceId()`) as
`decode` only.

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

<a id="property-decode"></a> `decode?`

</td>
<td>

(`v`, `read?`) => `any`

</td>
<td>

Reads a value into what the library holds. `read` is `true` for a value
from HL7 text, which must be in HL7's own format; `false` (or absent) for
one given in code, which may be more (a `Date`, an ISO 8601 date/time).

</td>
</tr>
<tr>
<td>

<a id="property-desc"></a> `desc?`

</td>
<td>

`string`

</td>
<td>

Description of the data type (`'Extended Person Name'`)

</td>
</tr>
<tr>
<td>

<a id="property-encode"></a> `encode?`

</td>
<td>

(`v`) => `string`

</td>
<td>

Writes a value of the type as HL7 text

</td>
</tr>
<tr>
<td>

<a id="property-fields"></a> `fields?`

</td>
<td>

`Record`\<`string`, [`HL7FieldDefinition`](HL7FieldDefinition.md)\>

</td>
<td>

Components by position, for a composite type; absent for a primitive one

</td>
</tr>
</tbody>
</table>
