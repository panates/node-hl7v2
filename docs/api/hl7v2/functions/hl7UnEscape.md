[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / hl7UnEscape

# hl7UnEscape()

```ts
function hl7UnEscape(value, message?): string | Buffer<ArrayBuffer> | null;
```

Unescapes HL7 text: `\F\ \S\ \T\ \R\ \E\` become the message's
delimiters (the defaults without a message), `\P` its truncation
character when it declares one, `\X000d` a CR, and other hexadecimal data
the characters its bytes encode in the message's character set (UTF-8 for a
UTF-16 or UTF-32 message). Highlighting, formatting, character set switch
and locally defined sequences are kept as written; any other sequence gives
its content.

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

The HL7 text.

</td>
</tr>
<tr>
<td>

`message?`

</td>
<td>

[`HL7Message`](../classes/HL7Message.md)\<[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)\>

</td>
<td>

The message whose delimiters and character set are used.

</td>
</tr>
</tbody>
</table>

## Returns

`string` \| `Buffer`\<`ArrayBuffer`\> \| `null`

The text; a `Buffer` when the value is hexadecimal data as a
  whole; `null` for `""` (HL7's null).

## Example

```ts
hl7UnEscape('DOE\\S\\JOHN'); // 'DOE^JOHN'
hl7UnEscape('""'); // null
```
