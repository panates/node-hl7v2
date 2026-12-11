[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [HL7Request](../README.md) / Options

# Options

The options of an `HL7Request`. All are optional.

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

<a id="property-acceptpending"></a> `acceptPending?`

</td>
<td>

`boolean`

</td>
<td>

Holds the accept acknowledgment back until the request is processed
(see `sendAccept()`). The server and the client set it with
`acceptAcknowledgment: 'processed'` when MSH-15 is valued.

</td>
</tr>
<tr>
<td>

<a id="property-beforeresponse"></a> `beforeResponse?`

</td>
<td>

[`HL7ResponseHook`](../../../type-aliases/HL7ResponseHook.md)[]

</td>
<td>

The hooks every answer passes before it is sent (see
`HL7Router.beforeResponse()`).

</td>
</tr>
<tr>
<td>

<a id="property-onerror"></a> `onError?`

</td>
<td>

(`error`) => `void`

</td>
<td>

Called with an error a hook threw, or one sending an answer that went
through the hooks.

</td>
</tr>
<tr>
<td>

<a id="property-prepare"></a> `prepare?`

</td>
<td>

(`message`) => `void`

</td>
<td>

Called with every answer before the hooks. `HL7Server` uses it to set
MSH-3 and MSH-4 of its acknowledgments (`applicationName`,
`facilityName`).

</td>
</tr>
</tbody>
</table>
