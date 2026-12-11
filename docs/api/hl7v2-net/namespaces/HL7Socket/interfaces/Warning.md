[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [HL7Socket](../README.md) / Warning

# Warning

The argument of the `warning` event: something the socket worked around
rather than failed on. A message whose MSH-18 names a character set this
library does not know (`ANSI`, for one) is still received and sent,
decoded or encoded with the default character set.

## Example

```ts
server.on('warning', (warning, socket) => console.warn(warning.message));
```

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

<a id="property-charset"></a> `charset`

</td>
<td>

`string`

</td>
<td>

The MSH-18 value.

</td>
</tr>
<tr>
<td>

<a id="property-code"></a> `code`

</td>
<td>

`"UNKNOWN_CHARSET"`

</td>
<td>

What was worked around.

</td>
</tr>
<tr>
<td>

<a id="property-direction"></a> `direction`

</td>
<td>

`"send"` \| `"receive"`

</td>
<td>

Whether the message was received or sent.

</td>
</tr>
<tr>
<td>

<a id="property-encoding"></a> `encoding`

</td>
<td>

`string`

</td>
<td>

The encoding used instead.

</td>
</tr>
<tr>
<td>

<a id="property-hl7message"></a> `hl7Message`

</td>
<td>

[`HL7Message`](../../../../hl7v2/classes/HL7Message.md)

</td>
<td>

The message.

</td>
</tr>
<tr>
<td>

<a id="property-message"></a> `message`

</td>
<td>

`string`

</td>
<td>

A description, such as
`Unknown character set "ANSI" in MSH-18 of a message to receive; decoded as utf-8`.

</td>
</tr>
</tbody>
</table>
