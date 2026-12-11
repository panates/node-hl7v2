[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7AckCondition

# HL7AckCondition

```ts
type HL7AckCondition = "AL" | "NE" | "ER" | "SU" | "";
```

An MSH-15 or MSH-16 value: `AL` (always), `NE` (never), `ER` (on error or
reject only), `SU` (on success only), or `''` when the field is empty.
