[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7ValidateOptions

# HL7ValidateOptions

Options of `HL7Message.validate()` and `validateMessage()`: which checks to run.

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

<a id="property-fields"></a> `fields?`

</td>
<td>

`boolean`

</td>
<td>

Check fields and components: required ones present, repetitions, data
types and maximum lengths. Default true.

</td>
</tr>
<tr>
<td>

<a id="property-structure"></a> `structure?`

</td>
<td>

`boolean`

</td>
<td>

Check the order of segments and groups, and that the required ones are
there, against the message structure. Default true.

</td>
</tr>
<tr>
<td>

<a id="property-tables"></a> `tables?`

</td>
<td>

`boolean`

</td>
<td>

Check coded values of `ID` fields against their HL7 table. `IS` fields,
whose tables are the site's own, are not checked. Default false: the
tables are one set for every version, so a code a version added later is
unknown to an earlier one.

</td>
</tr>
</tbody>
</table>
