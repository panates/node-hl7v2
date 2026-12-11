[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / AcknowledgmentCode

# AcknowledgmentCode

```ts
type AcknowledgmentCode = "AA" | "AE" | "AR" | "CA" | "CE" | "CR";
```

The codes of HL7 table 0008, Acknowledgment Code (MSA-1): `'AA'`, `'AE'`,
`'AR'` in original and enhanced mode, `'CA'`, `'CE'`, `'CR'` in enhanced
mode. A type only, not an enum; the codes' texts are in each dictionary's
table 8, read with `HL7Dictionary.tableValue(8, code)`.

- `AA` - Original mode: Application Accept; enhanced mode: Application acknowledgment: Accept
- `AE` - Original mode: Application Error; enhanced mode: Application acknowledgment: Error
- `AR` - Original mode: Application Reject; enhanced mode: Application acknowledgment: Reject
- `CA` - Enhanced mode: Accept acknowledgment: Commit Accept
- `CE` - Enhanced mode: Accept acknowledgment: Commit Error
- `CR` - Enhanced mode: Accept acknowledgment: Commit Reject
