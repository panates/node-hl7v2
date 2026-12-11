[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [Hl7Client](../README.md) / BackoffStrategy

# BackoffStrategy

A backoff strategy: a `backoff` package instance, or anything shaped
like one. It decides how long to wait between reconnection attempts.

## Methods

### backoff()

```ts
backoff(error?): void;
```

Starts waiting for the next attempt.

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

`any`

</td>
<td>

The error of the attempt that failed.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### failAfter()

```ts
failAfter(maxNumberOfRetry): void;
```

Gives up after a number of attempts.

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

`maxNumberOfRetry`

</td>
<td>

`number`

</td>
<td>

The number of attempts.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### on()

```ts
on(event, listener): this;
```

Adds a listener (`backoff`, `ready`, `fail`).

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
