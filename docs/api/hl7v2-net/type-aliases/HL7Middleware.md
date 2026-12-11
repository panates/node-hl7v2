[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7Middleware

# HL7Middleware

```ts
type HL7Middleware = (req, res, next) => void;
```

A message handler, in one of three forms:

- `(req, res) => void`
- `async (req, res) => ...`
- `(req, res, next) => void`

The router tells the forms apart by the number of declared parameters
(`Function.length`). With fewer than three, it awaits the handler and then
runs the next one. With three, the handler continues by calling `next()`;
one that never calls it ends the chain. A thrown error, a rejected promise
or `next(error)` goes to the error handlers. A default or rest parameter is
not counted in `length`.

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

Continues with the next handler.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Example

```ts
server.use((req, res, next) => {
  audit(req.message);
  next();
});
```
