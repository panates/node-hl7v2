[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / toHL7Number

# toHL7Number()

```ts
function toHL7Number(value): string | number;
```

The value conversion of the NM type. NM is an optional sign, digits and an
optional decimal point (`12.5`, `-3`, `.5`), with no exponent, no thousands
separator and no decimal comma: `'12,5'` is refused, not read as twelve.

A finite number is returned as it is. Text in NM's form (trimmed) is
returned as a number when a JavaScript number holds it exactly (15
significant digits or fewer), otherwise as the text, unrounded.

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

A number, or text in NM's form

</td>
</tr>
</tbody>
</table>

## Returns

`string` \| `number`

The number, or the text when a number cannot hold it exactly

## Throws

TypeError for a number that is not finite, or text not in NM's form

## Example

```ts
toHL7Number('12.5'); // 12.5
toHL7Number('.5'); // 0.5
toHL7Number('12345678901234567890'); // '12345678901234567890'
toHL7Number('1e3'); // throws TypeError
```
