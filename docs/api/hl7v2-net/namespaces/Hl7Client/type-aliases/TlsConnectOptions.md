[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [Hl7Client](../README.md) / TlsConnectOptions

# TlsConnectOptions

```ts
type TlsConnectOptions = StrictOmit<tls.ConnectionOptions, "socket"> & CommonConnectOptions;
```

The options of `createTlsClient()`: those of `tls.connect()` (without
`socket`) plus the client's own.
