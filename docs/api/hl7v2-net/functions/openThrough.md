[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / openThrough

# openThrough()

```ts
function openThrough(
   factory, 
   options, 
   secure, 
   timeout?
): HL7PendingConnection;
```

Opens a client connection through a factory: the socket it gives, and for
a TLS client a TLS socket over it, with the client's TLS options. The
server's name is used for SNI and the certificate check.

## Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`factory`

</td>
<td>

[`HL7ConnectionFactory`](../type-aliases/HL7ConnectionFactory.md)

</td>
<td>

Opens the plain socket.

</td>
</tr>
<tr>
<td>

`options`

</td>
<td>

`ConnectionOptions` & `TcpNetConnectOpts`

</td>
<td>

The client's connection options.

</td>
</tr>
<tr>
<td>

`secure`

</td>
<td>

`boolean`

</td>
<td>

Whether to start TLS over the socket.

</td>
</tr>
<tr>
<td>

`timeout?`

</td>
<td>

`number`

</td>
<td>

Passed to the factory: the client's `connectTimeout`.

</td>
</tr>
</tbody>
</table>

## Returns

[`HL7PendingConnection`](../classes/HL7PendingConnection.md)

The pending connection.
