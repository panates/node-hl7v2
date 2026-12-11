[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / encodeHL7String

# encodeHL7String()

```ts
function encodeHL7String(
   str, 
   charset?, 
   delimiters?, 
   defaultCharset?
): Buffer;
```

Encodes HL7 text with a character set, resolved with
`resolveHL7Encoding(charset, defaultCharset)`. A character the encoding
cannot represent is transliterated to its closest ASCII form (`Ş` becomes
`S`) instead of becoming `?`. Delimiters, CR and LF a transliteration would
produce (`＾` to `^`) are dropped, so the message structure cannot change.
UTF-16 is written big-endian after a byte order mark (`FE FF`); other
Unicode encodings are encoded as they are.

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

`str`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

The HL7 text.

</td>
</tr>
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

`delimiters?`

</td>
<td>

`string`

</td>
<td>

'\|^~\\\\&'

</td>
<td>

The characters a transliteration must not produce.
  Default: the default field separator and encoding characters.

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

`undefined`

</td>
<td>

The character set to use when `charset` is empty
  or unknown. Default UTF-8.

</td>
</tr>
</tbody>
</table>

## Returns

`Buffer`

The encoded text.

## Example

```ts
encodeHL7String('Şahin', 'ASCII').toString(); // 'Sahin'
```
