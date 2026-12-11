[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / isBatchData

# isBatchData()

```ts
function isBatchData(data): boolean;
```

Whether a received block is a batch: it starts with `FHS` or `BHS`, after
a UTF-8 byte order mark, NUL bytes (UTF-16) or leading non-word characters.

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

`data`

</td>
<td>

`Buffer`

</td>
<td>

The content of one MLLP block.

</td>
</tr>
</tbody>
</table>

## Returns

`boolean`
