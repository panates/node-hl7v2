[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / ackWanted

# ackWanted()

```ts
function ackWanted(condition, code): boolean;
```

Whether an acknowledgment with MSA-1 `code` is to be sent under
`condition`: `NE` never; `ER` only for a code other than `AA` and `CA`;
`SU` only for `AA` or `CA`; `AL` or empty always.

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

`condition`

</td>
<td>

[`HL7AckCondition`](../type-aliases/HL7AckCondition.md)

</td>
<td>

The MSH-15 or MSH-16 value.

</td>
</tr>
<tr>
<td>

`code`

</td>
<td>

`string`

</td>
<td>

The MSA-1 code of the acknowledgment.

</td>
</tr>
</tbody>
</table>

## Returns

`boolean`

Whether to send it.

## Example

```ts
ackWanted('ER', 'AA'); // false
ackWanted('ER', 'AE'); // true
```
