[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7BatchAcknowledgment

# HL7BatchAcknowledgment

```ts
type HL7BatchAcknowledgment = "all" | "errors" | "none";
```

Which acknowledgments a reply batch carries. These are the standard's
options:

- `'all'`: every message's acknowledgment (the default of the server and
  the client).
- `'errors'`: only those of messages not accepted (any MSA-1 other than
  `AA` and `CA`); a batch with no messages when all were accepted.
- `'none'`: no reply batch at all.
