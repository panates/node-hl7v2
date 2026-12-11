[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / charsetFromMSH18

# charsetFromMSH18()

```ts
function charsetFromMSH18(
   value, 
   repetitionSeparator?, 
   componentSeparator?
): string | undefined;
```

Returns the character set an MSH-18 value names: the first component of
its first non-empty repetition, trimmed. HL7 allows the first repetition to
be empty (`~UNICODE UTF-8`), meaning the default single-byte set plus the
ones listed after it.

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

`value`

</td>
<td>

`string` \| `undefined`

</td>
<td>

`undefined`

</td>
<td>

The MSH-18 value, as HL7 text.

</td>
</tr>
<tr>
<td>

`repetitionSeparator?`

</td>
<td>

`string`

</td>
<td>

`'~'`

</td>
<td>

Default `~`.

</td>
</tr>
<tr>
<td>

`componentSeparator?`

</td>
<td>

`string`

</td>
<td>

`'^'`

</td>
<td>

Default `^`.

</td>
</tr>
</tbody>
</table>

## Returns

`string` \| `undefined`

The character set, or `undefined` for an empty value.

## Example

```ts
charsetFromMSH18('~UNICODE UTF-8'); // 'UNICODE UTF-8'
```
