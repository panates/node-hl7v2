[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7MessageFilter

# HL7MessageFilter

```ts
type HL7MessageFilter = string | string[] | ((req) => boolean);
```

Which messages a handler takes. Patterns are matched case-insensitively:

- `'ADT^A01'`: message type and trigger event (MSH-9 components 1 and 2).
  `*` matches any part, so `'ADT^*'` (or just `'ADT'`) is every ADT message
  and `'*'` every message.
- `'ADT_A01'`: a message structure (any pattern with `_`), so every event
  that uses it: A01, A04, A08 and so on (see `HL7Message.structureName`). A
  message with no known structure name matches when its type and event,
  joined with `_`, are the pattern.
- A list of these. The handler takes a message any of them matches.
- A function that decides for itself.

## Example

```ts
server.use('ADT_A01', handler); // ADT^A01, ADT^A04, ADT^A08 ...
server.use(['ORU^R01', 'ORU^R30'], handler);
server.use(req => req.message.get('MSH-11') === 'T', testHandler);
```
