[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7ExchangeError

# HL7ExchangeError

An error of a message exchange. `HL7Server` answers a message its handlers
do not finish within `responseTimeout` with a NAK for
`new HL7ExchangeError('Response timeout')`.

## Extends

- [`HL7Error`](../../hl7v2/classes/HL7Error.md)

## Constructors

### Constructor

```ts
new HL7ExchangeError(message, args?): HL7ExchangeError;
```

Creates the error.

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

`message`

</td>
<td>

`string`

</td>
<td>

The error text.

</td>
</tr>
<tr>
<td>

`args?`

</td>
<td>

[`ErrorArgs`](../namespaces/HL7ExchangeError/interfaces/ErrorArgs.md)

</td>
<td>

The `HL7Error` arguments, with the request and response.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7ExchangeError`

#### Overrides

[`HL7Error`](../../hl7v2/classes/HL7Error.md).[`constructor`](../../hl7v2/classes/HL7Error.md#constructor)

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

<a id="property-request"></a> `request?`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)\>

</td>
<td>

The request involved.

</td>
</tr>
<tr>
<td>

<a id="property-response"></a> `response?`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)\>

</td>
<td>

The response involved.

</td>
</tr>
</tbody>
</table>
