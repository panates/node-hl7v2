[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7MessageDefinition

# HL7MessageDefinition

A message structure definition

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

Description of the message (`'Admit/visit notification'`)

</td>
</tr>
<tr>
<td>

<a id="property-segments"></a> `segments?`

</td>
<td>

`Record`\<`string`, [`HL7MessageSegmentsDefinition`](HL7MessageSegmentsDefinition.md)\>

</td>
<td>

The message structure: segments and groups keyed by name, ordered by `idx`

</td>
</tr>
</tbody>
</table>
