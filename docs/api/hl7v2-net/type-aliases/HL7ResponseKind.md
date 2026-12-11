[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7ResponseKind

# HL7ResponseKind

```ts
type HL7ResponseKind = "accept" | "application" | "reply" | "reject";
```

What an answer to a request is, as a `beforeResponse` hook is told:

- `'accept'`: an accept acknowledgment: `CA`, or `CE` / `CR` when processing
  failed (`acceptAcknowledgment: 'processed'`).
- `'application'`: the application acknowledgment the router sends when the
  handlers are done: `res.message`, `AA` or a NAK.
- `'reply'`: an answer a handler sends itself with `req.send()` (an
  `ADR^A19` for a `QRY^A19`, say).
- `'reject'`: a message refused before processing (validation: `CE` / `CR`,
  or `AE` / `AR`), or the NAK sent when the handlers time out.
