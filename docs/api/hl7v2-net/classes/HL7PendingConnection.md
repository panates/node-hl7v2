[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7PendingConnection

# HL7PendingConnection

A connection being opened by a factory (a proxy, or one of the caller's).
It stands for its socket until the socket is ready; over TLS, until the
handshake is done. It emits what the reconnect logic listens for
(`connect`, `error`, `close`, `end`). `Hl7Client` uses it.

## Extends

- `EventEmitter`

## Constructors

### Constructor

```ts
new HL7PendingConnection(open, readyEvent?): HL7PendingConnection;
```

Starts opening the connection.

#### Parameters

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

`open`

</td>
<td>

() => `Promise`\<`Socket`\>

</td>
<td>

Opens the socket.

</td>
</tr>
<tr>
<td>

`readyEvent?`

</td>
<td>

`string`

</td>
<td>

The socket event that marks it ready:
`'secureConnect'` over TLS. Without it, the socket is ready once open.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7PendingConnection`

#### Overrides

`EventEmitter.constructor`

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

<a id="property-socket"></a> `socket?`

</td>
<td>

`Socket`

</td>
<td>

The socket, once the factory has opened it.

</td>
</tr>
</tbody>
</table>

## Methods

### destroy()

```ts
destroy(error?): void;
```

Destroys the socket, or drops an attempt still under way.

#### Parameters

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

`error?`

</td>
<td>

`Error`

</td>
<td>

Emitted as `error`.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### end()

```ts
end(): void;
```

Ends the socket, or drops an attempt still under way.

#### Returns

`void`
