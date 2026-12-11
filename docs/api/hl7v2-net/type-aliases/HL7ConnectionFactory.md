[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7ConnectionFactory

# HL7ConnectionFactory

```ts
type HL7ConnectionFactory = (options) => Promise<net.Socket>;
```

Opens a connection to `host`:`port` and resolves with the connected
socket, plain TCP: a TLS client starts TLS over it. The client calls it
for every connection attempt, reconnects included. The client also gives
up on the attempt after `timeout`.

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

`options`

</td>
<td>

\{ `host`: `string`; `port`: `number`; `timeout?`: `number`; \}

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`options.host`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`options.port`

</td>
<td>

`number`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`options.timeout?`

</td>
<td>

`number`

</td>
<td>

Milliseconds the attempt may take (the client's connectTimeout)

</td>
</tr>
</tbody>
</table>

## Returns

`Promise`\<`net.Socket`\>
