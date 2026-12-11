[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2](../../../README.md) / [HL7Error](../README.md) / ErrorArgs

# ErrorArgs

The constructor arguments of `HL7Error`, all optional.

## Extended by

- [`ErrorArgs`](../../../../hl7v2-net/namespaces/HL7ExchangeError/interfaces/ErrorArgs.md)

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

<a id="property-ackcode"></a> `ackCode?`

</td>
<td>

`"AE"` \| `"AR"`

</td>
<td>

The acknowledgment code a NAK for this error carries.

</td>
</tr>
<tr>
<td>

<a id="property-apperrorcode"></a> `appErrorCode?`

</td>
<td>

`string`

</td>
<td>

The application's own error code, written to ERR-5.

</td>
</tr>
<tr>
<td>

<a id="property-componentposition"></a> `componentPosition?`

</td>
<td>

`number`

</td>
<td>

The component position, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-fieldposition"></a> `fieldPosition?`

</td>
<td>

`number`

</td>
<td>

The field position, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-hl7errorcode"></a> `hl7ErrorCode?`

</td>
<td>

`number`

</td>
<td>

The HL7 error code, from table 0357.

</td>
</tr>
<tr>
<td>

<a id="property-line"></a> `line?`

</td>
<td>

`number`

</td>
<td>

The line of the input where parsing failed, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-repetitionindex"></a> `repetitionIndex?`

</td>
<td>

`number`

</td>
<td>

The field repetition, from 0.

</td>
</tr>
<tr>
<td>

<a id="property-segmentsequence"></a> `segmentSequence?`

</td>
<td>

`number`

</td>
<td>

The segment's occurrence among the message's segments of its type, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-segmenttype"></a> `segmentType?`

</td>
<td>

`string`

</td>
<td>

The ID of the segment the error is in.

</td>
</tr>
<tr>
<td>

<a id="property-severity"></a> `severity?`

</td>
<td>

`"E"` \| `"W"` \| `"I"`

</td>
<td>

Error, warning or information. Default `'E'`.

</td>
</tr>
<tr>
<td>

<a id="property-subcomponentposition"></a> `subComponentPosition?`

</td>
<td>

`number`

</td>
<td>

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>
