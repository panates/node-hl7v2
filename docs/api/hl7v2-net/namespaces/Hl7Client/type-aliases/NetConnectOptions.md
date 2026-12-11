[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [Hl7Client](../README.md) / NetConnectOptions

# NetConnectOptions

```ts
type NetConnectOptions = StrictOmit<net.TcpNetConnectOpts, "onread" | "readable" | "writable"> & CommonConnectOptions;
```

The options of `createClient()`: those of `net.connect()` (without
`onread`, `readable`, `writable`) plus the client's own.
