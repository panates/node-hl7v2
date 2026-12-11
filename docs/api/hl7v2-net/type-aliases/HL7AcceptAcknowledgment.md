[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7AcceptAcknowledgment

# HL7AcceptAcknowledgment

```ts
type HL7AcceptAcknowledgment = "receipt" | "processed";
```

When the accept acknowledgment MSH-15 asks for is sent. This is the
`acceptAcknowledgment` option of `HL7Server` and `Hl7Client`:

- `'receipt'` (default): on receipt, before the handlers run.
- `'processed'`: once the handlers finish: `CA` when they succeed, `CE`
  (`CR` for a rejection) when one throws, calls `res.failed()` or times
  out. Use it when the handlers are what stores the message, so that `CA`
  means it is stored. See `HL7Request.sendAccept()`.
