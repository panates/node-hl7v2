[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / NextFunction

# NextFunction

```ts
type NextFunction = (err?) => void | Promise<void>;
```

Continues with the next handler. Given an error, it continues with the
error handlers instead.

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

`err?`

</td>
<td>

`Error`

</td>
<td>

The error to pass to the error handlers.

</td>
</tr>
</tbody>
</table>

## Returns

`void` \| `Promise`\<`void`\>
