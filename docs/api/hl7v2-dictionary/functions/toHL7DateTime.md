[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / toHL7DateTime

# toHL7DateTime()

```ts
function toHL7DateTime(value, read?): string;
```

The value conversion of the DTM type (and of 2.1's primitive TS). An HL7
value is checked and returned as written. A `Date`, or (when not `read`) a
string starting `YYYY-MM` read as ISO 8601, is formatted with
`formatHL7DateTime()`. One without a time is taken as local midnight.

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

An HL7 DTM value, a `Date` or an ISO 8601 string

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

`true` for a value read from HL7 text, which must be in
  HL7's form; `false` or absent for a value given in code, which may also
  be a `Date` or an ISO 8601 string

</td>
</tr>
</tbody>
</table>

## Returns

`string`

The DTM text

## Throws

TypeError `Value "<value>" is not a valid HL7 date/time` for text
  not in DTM form or with a part out of range; `Invalid Date` for an invalid
  `Date`; `Value "<value>" is not a valid date` for an ISO 8601 string that
  does not parse or whose month does not have the day

## Example

```ts
toHL7DateTime('202501020304', true); // '202501020304' - kept as written
toHL7DateTime('2025-01-02T03:04:05Z'); // '20250102060405+0300' in +03:00
toHL7DateTime('2025-01-02T03:04:05Z', true); // throws: not HL7's form
```
