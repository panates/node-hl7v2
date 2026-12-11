[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7\_CHARSET\_ENCODINGS

# HL7\_CHARSET\_ENCODINGS

```ts
const HL7_CHARSET_ENCODINGS: Record<string, string>;
```

HL7 table 0211 (MSH-18) values mapped to iconv-lite encoding names:
`ASCII`, `8859/1` to `8859/9`, `8859/15`, `ISO IR6`, `ISO IR14`,
`ISO IR87`, `ISO IR159`, `GB 18030-2000`, `KS X 1001`, `CNS 11643-1992`,
`BIG-5`, `UNICODE` (UTF-8), `UNICODE UTF-8`, `UNICODE UTF-16` and
`UNICODE UTF-32`. A value not listed here is tried as an encoding name as
it is. The object can be changed to add mappings.

## Example

```ts
HL7_CHARSET_ENCODINGS.ANSI = 'windows-1254';
```
