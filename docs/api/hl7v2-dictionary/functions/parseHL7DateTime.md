[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / parseHL7DateTime

# parseHL7DateTime()

```ts
function parseHL7DateTime(value): Date;
```

Reads an HL7 DT, DTM or TS value as a `Date`, in its offset, or as local
time without one. Missing parts are their lowest: `'2025'` is 2025-01-01
00:00 local time.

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

`string`

</td>
<td>

The HL7 date/time text

</td>
</tr>
</tbody>
</table>

## Returns

`Date`

The date

## Throws

TypeError `Value "<value>" is not a valid HL7 date/time` when the
  value is not in DTM form or a part is out of range (month 13, 31 February,
  hour 24)

## Example

```ts
parseHL7DateTime('20250102030405-0500').toISOString();
// '2025-01-02T08:04:05.000Z'
```
