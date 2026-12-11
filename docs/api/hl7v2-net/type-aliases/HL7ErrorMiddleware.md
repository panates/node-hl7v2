[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7ErrorMiddleware

# HL7ErrorMiddleware

```ts
type HL7ErrorMiddleware = (error, req, res, next) => void;
```

An error handler, in the same three forms as [HL7Middleware](HL7Middleware.md). With
fewer than four declared parameters it is awaited and the next one runs.
With four, it continues by calling `next()`, or replaces the error with
`next(otherError)`. Error handlers see the error but do not clear it.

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

`error`

</td>
<td>

`Error`

</td>
<td>

The error a handler threw or passed to `next()`.

</td>
</tr>
<tr>
<td>

`req`

</td>
<td>

[`HL7Request`](../classes/HL7Request.md)

</td>
<td>

The received message.

</td>
</tr>
<tr>
<td>

`res`

</td>
<td>

[`HL7Response`](../classes/HL7Response.md)

</td>
<td>

The answer to it.

</td>
</tr>
<tr>
<td>

`next`

</td>
<td>

[`NextFunction`](NextFunction.md)

</td>
<td>

Continues with the next error handler.

</td>
</tr>
</tbody>
</table>

## Returns

`void`
