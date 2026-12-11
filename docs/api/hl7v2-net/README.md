[**node-hl7v2**](../README.md)

***

[node-hl7v2](../README.md) / hl7v2-net

# hl7v2-net

An HL7 v2 MLLP server and client for Node.js, over TCP or TLS.

`HL7Server` accepts connections and `Hl7Client` opens one. Both pass each
received message to handlers added with `use()`, as an Express application
does, answer it with the acknowledgment it asks for, and send messages and
wait for their responses. Messages, batches and errors come
from the `hl7v2` package.

What happens to each received MLLP frame:

1. The bytes are split into frames (`<VT> ... <FS><CR>`). A frame over the
   buffer limit is dropped and the connection is closed.
2. The frame is parsed as a message, or as a batch when it starts with
   `FHS` or `BHS`. A message that cannot be parsed is answered with a
   NAK when its MSH can be read.
3. A response that a `sendMessageWaitAck()` call waits for, and any
   `ACK` message, go no further: they are not routed or acknowledged.
4. [acceptMessage](functions/acceptMessage.md) validates the message when `validate` is set and
   sends the accept acknowledgment MSH-15 asks for. An invalid message gets
   a NAK and is not routed.
5. The handlers run, with `res.message` set to an `AA` acknowledgment.
6. Unless a handler answered, `res.message` is sent when MSH-16 asks for
   it: `AA` when no handler failed, `AE` when one failed, `AR` for an
   `HL7Error` with code 200 to 203. A server answers handlers that
   run past `responseTimeout` (30 seconds) with `AE`.
7. The messages of a batch go through steps 3 to 6 one by one. Their
   answers are sent together as one reply batch.

Acknowledgment modes ([ackModeOf](functions/ackModeOf.md)): when MSH-15 and MSH-16 are both
empty (original mode), each message gets one application acknowledgment,
`AA`, `AE` or `AR`. When either is set (enhanced mode), each one says
when its acknowledgment is sent: `AL` always, `NE` never, `ER` on an
error only, `SU` on success only. MSH-15 asks for the accept
acknowledgment (`CA`, `CE`, `CR`), sent on receipt or after the
handlers ([HL7AcceptAcknowledgment](type-aliases/HL7AcceptAcknowledgment.md)). MSH-16 asks for the application
acknowledgment, sent after the handlers.

Batches: one MLLP block holds a message or a batch (`FHS ... FTS` or
`BHS ... BTS`). Each message of a batch is handled as if it came alone,
and the batch is answered with a reply batch whose header refers to the
received one. [HL7BatchAcknowledgment](type-aliases/HL7BatchAcknowledgment.md) chooses which acknowledgments
the reply carries.

Guides: [Network](https://github.com/panates/node-hl7v2/blob/main/docs/network.md),
[Acknowledgments](https://github.com/panates/node-hl7v2/blob/main/docs/acknowledgments.md),
[Batches](https://github.com/panates/node-hl7v2/blob/main/docs/batches.md), [Validation](https://github.com/panates/node-hl7v2/blob/main/docs/validation.md),
[Character sets](https://github.com/panates/node-hl7v2/blob/main/docs/encoding.md).

## Namespaces

- [Hl7Client](namespaces/Hl7Client/README.md)
- [HL7ExchangeError](namespaces/HL7ExchangeError/README.md)
- [HL7Request](namespaces/HL7Request/README.md)
- [HL7Server](namespaces/HL7Server/README.md)
- [HL7Socket](namespaces/HL7Socket/README.md)

## Classes

- [HL7BatchReplies](classes/HL7BatchReplies.md)
- [Hl7Client](classes/Hl7Client.md)
- [HL7ExchangeError](classes/HL7ExchangeError.md)
- [HL7PendingConnection](classes/HL7PendingConnection.md)
- [HL7Request](classes/HL7Request.md)
- [HL7Response](classes/HL7Response.md)
- [HL7Router](classes/HL7Router.md)
- [HL7Server](classes/HL7Server.md)
- [HL7Socket](classes/HL7Socket.md)

## Interfaces

- [HL7AckMode](interfaces/HL7AckMode.md)
- [HL7ProxyOptions](interfaces/HL7ProxyOptions.md)
- [HL7ResponseContext](interfaces/HL7ResponseContext.md)

## Type Aliases

- [HL7AcceptAcknowledgment](type-aliases/HL7AcceptAcknowledgment.md)
- [HL7AckCondition](type-aliases/HL7AckCondition.md)
- [HL7BatchAcknowledgment](type-aliases/HL7BatchAcknowledgment.md)
- [HL7ConnectionFactory](type-aliases/HL7ConnectionFactory.md)
- [HL7ErrorMiddleware](type-aliases/HL7ErrorMiddleware.md)
- [HL7MessageFilter](type-aliases/HL7MessageFilter.md)
- [HL7Middleware](type-aliases/HL7Middleware.md)
- [HL7ResponseHook](type-aliases/HL7ResponseHook.md)
- [HL7ResponseKind](type-aliases/HL7ResponseKind.md)
- [NextFunction](type-aliases/NextFunction.md)

## Functions

- [acceptMessage](functions/acceptMessage.md)
- [ackCodeOf](functions/ackCodeOf.md)
- [ackModeOf](functions/ackModeOf.md)
- [acknowledges](functions/acknowledges.md)
- [ackWanted](functions/ackWanted.md)
- [answersBatch](functions/answersBatch.md)
- [identifyBatchFile](functions/identifyBatchFile.md)
- [isBatchData](functions/isBatchData.md)
- [openThrough](functions/openThrough.md)
- [replyBatchFile](functions/replyBatchFile.md)
- [socksConnection](functions/socksConnection.md)
