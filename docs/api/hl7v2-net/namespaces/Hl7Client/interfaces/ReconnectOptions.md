[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [Hl7Client](../README.md) / ReconnectOptions

# ReconnectOptions

How a failed or lost connection is retried. Passed to `reconnect-core`
and the `backoff` package.

## Example

```ts
const client = Hl7Client.createClient({
  host: 'localhost',
  port: 2575,
  connectTimeout: 5000,
  reconnect: { strategy: 'exponential', initialDelay: 500, maxDelay: 10000 },
});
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

<a id="property-failafter"></a> `failAfter?`

</td>
<td>

`number`

</td>
<td>

Stop after this many failed attempts. Default: never stop.

</td>
</tr>
<tr>
<td>

<a id="property-immediate"></a> `immediate?`

</td>
<td>

`boolean`

</td>
<td>

Treat the connection as made as soon as the socket is created, not on
its `connect` event.

</td>
</tr>
<tr>
<td>

<a id="property-initialdelay"></a> `initialDelay?`

</td>
<td>

`number`

</td>
<td>

The first delay, in milliseconds. Default (from `backoff`): 100.

</td>
</tr>
<tr>
<td>

<a id="property-maxdelay"></a> `maxDelay?`

</td>
<td>

`number`

</td>
<td>

The largest delay, in milliseconds. Default (from `backoff`): 10000.

</td>
</tr>
<tr>
<td>

<a id="property-randomisationfactor"></a> `randomisationFactor?`

</td>
<td>

`number`

</td>
<td>

Between 0 and 1: how much each delay is randomised. Default (from
`backoff`): 0.

</td>
</tr>
<tr>
<td>

<a id="property-strategy"></a> `strategy?`

</td>
<td>

[`BackoffStrategy`](BackoffStrategy.md) \| `"fibonacci"` \| `"exponential"`

</td>
<td>

The delay sequence between attempts, or a strategy of your own: a
`backoff` package instance (`backoff.exponential(...)`), or any object
with its `backoff()`, `reset()`, `failAfter()` and `on()`. Default
`'fibonacci'`.

</td>
</tr>
</tbody>
</table>
