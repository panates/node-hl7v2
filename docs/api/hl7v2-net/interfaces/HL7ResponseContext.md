[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7ResponseContext

# HL7ResponseContext

What a `beforeResponse` hook is told about the answer it is given.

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

<a id="property-error"></a> `error?`

</td>
<td>

`Error`

</td>
<td>

The error the answer reports, when it reports one

</td>
</tr>
<tr>
<td>

<a id="property-kind"></a> `kind`

</td>
<td>

[`HL7ResponseKind`](../type-aliases/HL7ResponseKind.md)

</td>
<td>

What the answer is.

</td>
</tr>
<tr>
<td>

<a id="property-request"></a> `request`

</td>
<td>

[`HL7Request`](../classes/HL7Request.md)

</td>
<td>

The request answered: its message, socket, batch

</td>
</tr>
<tr>
<td>

<a id="property-socket"></a> `socket`

</td>
<td>

[`HL7Socket`](../classes/HL7Socket.md)

</td>
<td>

The connection the answer goes out on

</td>
</tr>
</tbody>
</table>
