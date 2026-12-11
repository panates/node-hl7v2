[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / socksConnection

# socksConnection()

```ts
function socksConnection(proxy): HL7ConnectionFactory;
```

The connection factory the client's `proxy` option uses: a SOCKS
`CONNECT` through `proxy` to the server. The `socks` package is loaded the
first time a proxy is used.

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

`proxy`

</td>
<td>

[`HL7ProxyOptions`](../interfaces/HL7ProxyOptions.md)

</td>
<td>

The SOCKS proxy.

</td>
</tr>
</tbody>
</table>

## Returns

[`HL7ConnectionFactory`](../type-aliases/HL7ConnectionFactory.md)

A factory for the client's `createConnection` option.
