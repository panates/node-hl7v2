[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / formatHL7Date

# formatHL7Date()

```ts
function formatHL7Date(date): string;
```

Formats a `Date` as an HL7 DT, its local date: `20250102`.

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

`date`

</td>
<td>

`Date`

</td>
<td>

The date to format

</td>
</tr>
</tbody>
</table>

## Returns

`string`

The DT text

## Throws

TypeError `Invalid Date` for an invalid `Date`
