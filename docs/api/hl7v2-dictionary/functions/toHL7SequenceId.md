[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / toHL7SequenceId

# toHL7SequenceId()

```ts
function toHL7SequenceId(value): string | number;
```

The value conversion of the SI type, a non-negative integer. A non-negative
integer number is returned as it is; text of digits is returned as
`toHL7Number()` returns it.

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

`value`

</td>
<td>

`unknown`

</td>
<td>

A number, or text of digits

</td>
</tr>
</tbody>
</table>

## Returns

`string` \| `number`

The number, or the text when a number cannot hold it exactly

## Throws

TypeError for anything that is not a non-negative integer

## Example

```ts
toHL7SequenceId('42'); // 42
toHL7SequenceId(-1); // throws TypeError
```
