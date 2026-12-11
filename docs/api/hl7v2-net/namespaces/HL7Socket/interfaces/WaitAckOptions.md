[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [HL7Socket](../README.md) / WaitAckOptions

# WaitAckOptions

The options of `sendMessageWaitAck()`.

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

<a id="property-acknowledgment"></a> `acknowledgment?`

</td>
<td>

`"accept"` \| `"application"`

</td>
<td>

In enhanced mode (MSH-15 or MSH-16 valued), which acknowledgment
resolves `sendMessageWaitAck()`:

- `'accept'`: the accept acknowledgment (`CA`, `CE`, `CR`).
- `'application'`: the application acknowledgment (`AA`, `AE`, `AR`).
  A `CA` before it is passed over; a `CE` or `CR` resolves it, since
  no application acknowledgment follows them.

Default: `'accept'` when MSH-15 asks for it (valued and not `NE`),
otherwise `'application'`.

</td>
</tr>
</tbody>
</table>
