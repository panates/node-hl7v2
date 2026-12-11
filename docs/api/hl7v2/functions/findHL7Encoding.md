[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / findHL7Encoding

# findHL7Encoding()

```ts
function findHL7Encoding(charset?): string | undefined;
```

Returns the iconv-lite encoding an MSH-18 value names, through
`HL7_CHARSET_ENCODINGS` or as an iconv-lite encoding name itself. `ANSI`
names none: it means whatever code page the sender's Windows uses. Map it
when you know it.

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

`charset?`

</td>
<td>

`string`

</td>
<td>

The MSH-18 value.

</td>
</tr>
</tbody>
</table>

## Returns

`string` \| `undefined`

The encoding name, or `undefined` when the value names none this
  library knows.

## Example

```ts
HL7_CHARSET_ENCODINGS.ANSI = 'windows-1254';
findHL7Encoding('ANSI'); // 'windows-1254'
```
