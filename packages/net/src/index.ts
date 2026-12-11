/**
 * An HL7 v2 MLLP server and client for Node.js, over TCP or TLS.
 *
 * `HL7Server` accepts connections and `Hl7Client` opens one. Both pass each
 * received message to handlers added with `use()`, as an Express application
 * does, answer it with the acknowledgment it asks for, and send messages and
 * wait for their responses. Messages, batches and errors come
 * from the `hl7v2` package.
 *
 * What happens to each received MLLP frame:
 *
 * 1. The bytes are split into frames (`<VT> ... <FS><CR>`). A frame over the
 *    buffer limit is dropped and the connection is closed.
 * 2. The frame is parsed as a message, or as a batch when it starts with
 *    `FHS` or `BHS`. A message that cannot be parsed is answered with a
 *    NAK when its MSH can be read.
 * 3. A response that a `sendMessageWaitAck()` call waits for, and any
 *    `ACK` message, go no further: they are not routed or acknowledged.
 * 4. {@link acceptMessage} validates the message when `validate` is set and
 *    sends the accept acknowledgment MSH-15 asks for. An invalid message gets
 *    a NAK and is not routed.
 * 5. The handlers run, with `res.message` set to an `AA` acknowledgment.
 * 6. Unless a handler answered, `res.message` is sent when MSH-16 asks for
 *    it: `AA` when no handler failed, `AE` when one failed, `AR` for an
 *    `HL7Error` with code 200 to 203. A server answers handlers that
 *    run past `responseTimeout` (30 seconds) with `AE`.
 * 7. The messages of a batch go through steps 3 to 6 one by one. Their
 *    answers are sent together as one reply batch.
 *
 * Acknowledgment modes ({@link ackModeOf}): when MSH-15 and MSH-16 are both
 * empty (original mode), each message gets one application acknowledgment,
 * `AA`, `AE` or `AR`. When either is set (enhanced mode), each one says
 * when its acknowledgment is sent: `AL` always, `NE` never, `ER` on an
 * error only, `SU` on success only. MSH-15 asks for the accept
 * acknowledgment (`CA`, `CE`, `CR`), sent on receipt or after the
 * handlers ({@link HL7AcceptAcknowledgment}). MSH-16 asks for the application
 * acknowledgment, sent after the handlers.
 *
 * Batches: one MLLP block holds a message or a batch (`FHS ... FTS` or
 * `BHS ... BTS`). Each message of a batch is handled as if it came alone,
 * and the batch is answered with a reply batch whose header refers to the
 * received one. {@link HL7BatchAcknowledgment} chooses which acknowledgments
 * the reply carries.
 *
 * Guides: {@link https://github.com/panates/node-hl7v2/blob/main/docs/network.md | Network},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/acknowledgments.md | Acknowledgments},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/batches.md | Batches}, {@link https://github.com/panates/node-hl7v2/blob/main/docs/validation.md | Validation},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/encoding.md | Character sets}.
 *
 * @packageDocumentation
 */
export * from './helpers/acknowledgment.js';
export * from './helpers/batch.js';
export * from './helpers/connection.js';
export * from './helpers/hl7-exchange-error.js';
export * from './hl7-client.js';
export * from './hl7-request.js';
export * from './hl7-response.js';
export * from './hl7-router.js';
export * from './hl7-server.js';
export * from './hl7-socket.js';
export * from './types.js';
