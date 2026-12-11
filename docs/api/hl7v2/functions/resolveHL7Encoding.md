[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / resolveHL7Encoding

# resolveHL7Encoding()

```ts
function resolveHL7Encoding(charset?, defaultCharset?): string;
```

Resolves an HL7 character set (MSH-18) to an iconv-lite encoding name, as
`findHL7Encoding(charset)`, falling back to `findHL7Encoding(defaultCharset)`
and then to `'utf-8'`.

## Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`charset?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

The MSH-18 value.

</td>
</tr>
<tr>
<td>

`defaultCharset?`

</td>
<td>

`string`

</td>
<td>

`'utf-8'`

</td>
<td>

The character set to use when `charset` is empty
  or unknown. Default `'utf-8'`.

</td>
</tr>
</tbody>
</table>

## Returns

`string`

The iconv-lite encoding name.

## Example

```ts
resolveHL7Encoding('8859/9'); // 'latin5'
resolveHL7Encoding('ANSI'); // 'utf-8', unless ANSI is mapped
```
