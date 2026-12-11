[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7Path

# HL7Path

A location in a message, as `parseHL7Path()` reads it:

```text
PID-5-1                 the first PID, field 5, component 1
OBX(2)-5                the third OBX of the message, field 5
PID-3(1)-1              PID-3's second repetition, component 1
PID-5-1-2               component 1, sub-component 2
/PATIENT_RESULT/ORDER_OBSERVATION(1)/OBX(0)-5
                        through the message structure's groups
```

Numbers in parentheses (group, segment and field repetitions) count from
0; field, component and sub-component numbers from 1. A path with groups
starts with `/`; without them a segment is searched in the whole message. A
group is found by its name in any version (see `HL7MessageNode.getNode()`).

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

<a id="property-component"></a> `component?`

</td>
<td>

`number`

</td>
<td>

The component position, from 1; `undefined` when the path does not reach it.

</td>
</tr>
<tr>
<td>

<a id="property-field"></a> `field?`

</td>
<td>

`number`

</td>
<td>

The field position, from 1; `undefined` when the path ends at the segment.

</td>
</tr>
<tr>
<td>

<a id="property-groups"></a> `groups`

</td>
<td>

`object`[]

</td>
<td>

The path's groups, with their repetition indexes, from 0.

</td>
</tr>
<tr>
<td>

<a id="property-repetition"></a> `repetition`

</td>
<td>

`number`

</td>
<td>

The field repetition, from 0. Default 0.

</td>
</tr>
<tr>
<td>

<a id="property-segment"></a> `segment`

</td>
<td>

`string`

</td>
<td>

The segment ID.

</td>
</tr>
<tr>
<td>

<a id="property-segmentindex"></a> `segmentIndex`

</td>
<td>

`number`

</td>
<td>

The segment's repetition, from 0. Default 0.

</td>
</tr>
<tr>
<td>

<a id="property-subcomponent"></a> `subComponent?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1; `undefined` when the path does not reach it.

</td>
</tr>
</tbody>
</table>
