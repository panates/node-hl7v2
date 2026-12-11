[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7ProxyOptions

# HL7ProxyOptions

A SOCKS proxy a client connects through: v4 (with v4a, the proxy
resolving a host name) or v5, with a user ID (v4) or a user name and
password (v5) when the proxy asks for them. The shape of the `socks`
package's SocksProxy.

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

<a id="property-host"></a> `host`

</td>
<td>

`string`

</td>
<td>

The proxy's host name or address.

</td>
</tr>
<tr>
<td>

<a id="property-password"></a> `password?`

</td>
<td>

`string`

</td>
<td>

v5: the password, with userId

</td>
</tr>
<tr>
<td>

<a id="property-port"></a> `port`

</td>
<td>

`number`

</td>
<td>

The proxy's port.

</td>
</tr>
<tr>
<td>

<a id="property-type"></a> `type`

</td>
<td>

`4` \| `5`

</td>
<td>

The SOCKS version: 4 (v4a when the server is given by name) or 5.

</td>
</tr>
<tr>
<td>

<a id="property-userid"></a> `userId?`

</td>
<td>

`string`

</td>
<td>

v4: the user ID; v5: the user name

</td>
</tr>
</tbody>
</table>
