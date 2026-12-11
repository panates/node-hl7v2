[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / hl7Escape

# hl7Escape()

```ts
function hl7Escape(value, message?): string;
```

Escapes a value for HL7 text with the message's delimiters, or the defaults
without a message.

- The field, component, sub-component and repetition separators and the
  escape character become `\F\`, `\S`, `\T\`, `\R` and `\E\`; the
  truncation character, when the message declares one, becomes `\P`.
- A `Buffer`, typed array or array of bytes gives hexadecimal data
  (`\X...\`) in the message's escape character.
- Control characters: a CR is written as `\X000d`, a LF or tab as it is,
  any other as hexadecimal data of its bytes in the message's character set
  (`\X0B\`), so a VT or FS cannot end an MLLP frame.
- Highlighting (`\H`, `\N\`), formatting (`\.br`), character set
  switches (`\Cxxyy\`, `\Mxxyyzz`) and locally defined (`\Zxx\`)
  sequences already in the value pass through unchanged.
- Text that looks like hexadecimal data (`\X41`) is escaped
  (`\E\X41\E\`), since hexadecimal data is always read as the characters
  it encodes. To send hexadecimal data, give those characters, or a
  `Buffer`.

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

`string` \| `null`

</td>
<td>

The value. `null` gives `""` (HL7's null); `undefined` an
  empty string.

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

`string`

The escaped text.

## Example

```ts
hl7Escape('DOE^JOHN'); // 'DOE\S\JOHN'
```
