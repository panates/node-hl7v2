[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7SegmentDefinition

# HL7SegmentDefinition

A segment definition: its description and its fields. Definitions from the
generated data are frozen; change them through `HL7Dictionary.extend()` or
`overwriteSegments()`.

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

<a id="property-desc"></a> `desc?`

</td>
<td>

`string`

</td>
<td>

Description of the segment (`'Patient Identification'`)

</td>
</tr>
<tr>
<td>

<a id="property-fields"></a> `fields`

</td>
<td>

`Record`\<`string`, [`HL7FieldDefinition`](HL7FieldDefinition.md)\>

</td>
<td>

Fields by position, `'1'` first. A field the version withdrew is absent;
the fields after it keep their numbers.

</td>
</tr>
</tbody>
</table>
