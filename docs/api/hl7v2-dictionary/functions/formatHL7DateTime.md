[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / formatHL7DateTime

# formatHL7DateTime()

```ts
function formatHL7DateTime(date, options?): string;
```

Formats a `Date` as an HL7 DTM in local time with its offset:
`20250102060405.678+0300`. Milliseconds are written only when not 0.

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

The DTM text

## Throws

TypeError `Invalid Date` for an invalid `Date`

## Example

```ts
// In a +03:00 time zone
const date = new Date(2025, 0, 2, 6, 4, 5, 678);
formatHL7DateTime(date); // '20250102060405.678+0300'
formatHL7DateTime(date, { offset: false }); // '20250102060405.678'
```
