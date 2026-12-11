[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / detectByteOrderMark

# detectByteOrderMark()

```ts
function detectByteOrderMark(input): 
  | {
  data: Buffer;
  encoding: string;
}
  | undefined;
```

Detects a byte order mark at the start of a buffer, after an optional MLLP
start block: UTF-8, UTF-16 LE or BE, UTF-32 LE or BE. A message encoded in
UTF-16 or UTF-32 can only be recognized this way: its MSH segment cannot be
read before its encoding is known.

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

`input`

</td>
<td>

`Buffer`

</td>
<td>

The bytes.

</td>
</tr>
</tbody>
</table>

## Returns

The iconv-lite encoding and the payload without the start block,
  the byte order mark and the MLLP end block; `undefined` when there is no
  byte order mark.

### Type Literal

```ts
{
  data: Buffer;
  encoding: string;
}
```

<table>
<thead>
<tr>
<th align="left">Name</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`data`

</td>
<td>

`Buffer`

</td>
<td>

The payload, without framing and byte order mark.

</td>
</tr>
<tr>
<td>

`encoding`

</td>
<td>

`string`

</td>
<td>

The iconv-lite encoding the byte order mark names.

</td>
</tr>
</tbody>
</table>

***

`undefined`
