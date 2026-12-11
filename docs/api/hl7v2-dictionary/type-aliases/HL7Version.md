[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7Version

# HL7Version

```ts
type HL7Version = `${number}.${number}` | `${number}.${number}.${number}`;
```

An HL7 version string. The type takes any two- or three-part version; the
namespace of the same name holds a constant for each version with a
dictionary.

`HL7Version` is a namespace of constants, not a TypeScript `enum`.
`HL7Version.v2_1` is typed `HL7Version`; the other constants have their
literal types (`'2.5'`).
