[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / formatHL7Time

# formatHL7Time()

```ts
function formatHL7Time(date, options?): string;
```

Formats a `Date`'s time as an HL7 TM in local time with its offset:
`060405.678+0300`. Milliseconds are written only when not 0.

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

The date whose time to format

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

\{ `offset?`: `boolean`; \}

</td>
<td>

`offset: false` leaves the offset out

</td>
</tr>
<tr>
<td>

`options.offset?`

</td>
<td>

`boolean`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

## Returns

`string`

The TM text

## Throws

TypeError `Invalid Date` for an invalid `Date`
