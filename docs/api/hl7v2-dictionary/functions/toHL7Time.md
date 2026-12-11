[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / toHL7Time

# toHL7Time()

```ts
function toHL7Time(value, read?): string;
```

The value conversion of the TM type. An HL7 value is checked and returned as
written. A `Date`'s time is formatted with `formatHL7Time()`. When not
`read`, a time written with colons (`06:04:05`) is accepted and returned
without them; ISO 8601 date/time strings are not accepted.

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

`string` \| `Date`

</td>
<td>

An HL7 TM value or a `Date`

</td>
</tr>
<tr>
<td>

`read?`

</td>
<td>

`boolean`

</td>
<td>

`true` for a value read from HL7 text, which must be in HL7's
  form; `false` or absent for a value given in code

</td>
</tr>
</tbody>
</table>

## Returns

`string`

The TM text

## Throws

TypeError `Value "<value>" is not a valid HL7 time` for text not in
  TM form or with a part out of range (hour 24); `Invalid Date` for an
  invalid `Date`

## Example

```ts
toHL7Time('06:04:05'); // '060405'
```
