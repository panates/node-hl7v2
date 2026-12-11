[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [Hl7Client](../README.md) / ConnectionManager

# ConnectionManager

The reconnect logic behind a client: the emitter of `reconnect-core`.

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

<a id="property-reconnect"></a> `reconnect`

</td>
<td>

`boolean`

</td>
<td>

Whether a failed or lost connection is retried.

</td>
</tr>
</tbody>
</table>

## Methods

### connect()

```ts
connect(args): this;
```

Opens a connection.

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

`args`

</td>
<td>

\{ `options`: \| [`NetConnectOptions`](../type-aliases/NetConnectOptions.md) \| [`TlsConnectOptions`](../type-aliases/TlsConnectOptions.md); `tls?`: `boolean`; \}

</td>
<td>

Whether to use TLS, and the client's options.

</td>
</tr>
<tr>
<td>

`args.options`

</td>
<td>

 \| [`NetConnectOptions`](../type-aliases/NetConnectOptions.md) \| [`TlsConnectOptions`](../type-aliases/TlsConnectOptions.md)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`args.tls?`

</td>
<td>

`boolean`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Returns

`this`

***

### disconnect()

```ts
disconnect(): this;
```

Closes the connection.

#### Returns

`this`

***

### on()

```ts
on(event, listener): this;
```

Adds a listener.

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

`event`

</td>
<td>

`string`

</td>
<td>

The event name.

</td>
</tr>
<tr>
<td>

`listener`

</td>
<td>

(...`args`) => `void`

</td>
<td>

The listener.

</td>
</tr>
</tbody>
</table>

#### Returns

`this`

***

### reset()

```ts
reset(): void;
```

Starts the delay sequence over.

#### Returns

`void`
