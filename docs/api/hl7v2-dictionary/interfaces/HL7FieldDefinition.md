[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7FieldDefinition

# HL7FieldDefinition

A field of a segment, or a component of a composite data type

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

<a id="property-conflen"></a> `confLen?`

</td>
<td>

`number`

</td>
<td>

Conformance length (2.7+): the length a receiver must at least keep. From
2.7 on most string fields have this instead of `len`.

</td>
</tr>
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

Description of the field (`'Patient Name'`)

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

Writes a value as HL7 text. A field definition has it only where the
dictionary attaches it to a component: the first component (Time) of the
composite `TS` type, 2.2 to 2.5.1, has the DTM conversions.

</td>
</tr>
<tr>
<td>

<a id="property-item"></a> `item?`

</td>
<td>

`number`

</td>
<td>

HL7 data element number: PID-5 is item 108

</td>
</tr>
<tr>
<td>

<a id="property-len"></a> `len?`

</td>
<td>

`number`

</td>
<td>

Maximum length

</td>
</tr>
<tr>
<td>

<a id="property-minlen"></a> `minLen?`

</td>
<td>

`number`

</td>
<td>

Minimum length

</td>
</tr>
<tr>
<td>

<a id="property-opt"></a> `opt?`

</td>
<td>

[`HL7DatatypeOptional`](../type-aliases/HL7DatatypeOptional.md)

</td>
<td>

Optionality: `'R'` required, `'O'` optional, `'C'` conditional, `'B'` kept
for backward compatibility, `'S'`

</td>
</tr>
<tr>
<td>

<a id="property-rep"></a> `rep?`

</td>
<td>

[`HL7DatatypeRepetition`](../type-aliases/HL7DatatypeRepetition.md)

</td>
<td>

Repetition: the number of times the field may occur, or `'infinite'`

</td>
</tr>
<tr>
<td>

<a id="property-table"></a> `table?`

</td>
<td>

`number`

</td>
<td>

Number of the HL7 table the field's codes come from

</td>
</tr>
<tr>
<td>

<a id="property-truncate"></a> `truncate?`

</td>
<td>

`boolean`

</td>
<td>

Whether a longer value may be truncated (2.7+): `true` is HL7's `#`,
`false` its `=` (never)

</td>
</tr>
<tr>
<td>

<a id="property-type"></a> `type`

</td>
<td>

`string`

</td>
<td>

Data type name (`'XPN'`, `'ST'`)

</td>
</tr>
</tbody>
</table>
