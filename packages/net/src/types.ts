import type { HL7Message } from 'hl7v2';
import type { HL7Request } from './hl7-request.js';
import type { HL7Response } from './hl7-response.js';
import type { HL7Socket } from './hl7-socket.js';

/**
 * Continues with the next handler. Given an error, it continues with the
 * error handlers instead.
 *
 * @param err - The error to pass to the error handlers.
 */
export type NextFunction = (err?: Error) => void | Promise<void>;

/**
 * A message handler, in one of three forms:
 *
 * - `(req, res) => void`
 * - `async (req, res) => ...`
 * - `(req, res, next) => void`
 *
 * The router tells the forms apart by the number of declared parameters
 * (`Function.length`). With fewer than three, it awaits the handler and then
 * runs the next one. With three, the handler continues by calling `next()`;
 * one that never calls it ends the chain. A thrown error, a rejected promise
 * or `next(error)` goes to the error handlers. A default or rest parameter is
 * not counted in `length`.
 *
 * @param req - The received message.
 * @param res - The answer to it.
 * @param next - Continues with the next handler.
 *
 * @example
 * ```ts
 * server.use((req, res, next) => {
 *   audit(req.message);
 *   next();
 * });
 * ```
 */
/*
 * One signature rather than a union of the three forms, so the compiler can
 * type an inline handler's parameters: a handler declaring fewer parameters
 * is still one.
 */
export type HL7Middleware = (
  req: HL7Request,
  res: HL7Response,
  next: NextFunction,
) => void;

/**
 * An error handler, in the same three forms as {@link HL7Middleware}. With
 * fewer than four declared parameters it is awaited and the next one runs.
 * With four, it continues by calling `next()`, or replaces the error with
 * `next(otherError)`. Error handlers see the error but do not clear it.
 *
 * @param error - The error a handler threw or passed to `next()`.
 * @param req - The received message.
 * @param res - The answer to it.
 * @param next - Continues with the next error handler.
 */
export type HL7ErrorMiddleware = (
  error: Error,
  req: HL7Request,
  res: HL7Response,
  next: NextFunction,
) => void;

/**
 * Which messages a handler takes. Patterns are matched case-insensitively:
 *
 * - `'ADT^A01'`: message type and trigger event (MSH-9 components 1 and 2).
 *   `*` matches any part, so `'ADT^*'` (or just `'ADT'`) is every ADT message
 *   and `'*'` every message.
 * - `'ADT_A01'`: a message structure (any pattern with `_`), so every event
 *   that uses it: A01, A04, A08 and so on (see `HL7Message.structureName`). A
 *   message with no known structure name matches when its type and event,
 *   joined with `_`, are the pattern.
 * - A list of these. The handler takes a message any of them matches.
 * - A function that decides for itself.
 *
 * @example
 * ```ts
 * server.use('ADT_A01', handler); // ADT^A01, ADT^A04, ADT^A08 ...
 * server.use(['ORU^R01', 'ORU^R30'], handler);
 * server.use(req => req.message.get('MSH-11') === 'T', testHandler);
 * ```
 */
export type HL7MessageFilter =
  string | string[] | ((req: HL7Request) => boolean);

/**
 * What an answer to a request is, as a `beforeResponse` hook is told:
 *
 * - `'accept'`: an accept acknowledgment: `CA`, or `CE` / `CR` when processing
 *   failed (`acceptAcknowledgment: 'processed'`).
 * - `'application'`: the application acknowledgment the router sends when the
 *   handlers are done: `res.message`, `AA` or a NAK.
 * - `'reply'`: an answer a handler sends itself with `req.send()` (an
 *   `ADR^A19` for a `QRY^A19`, say).
 * - `'reject'`: a message refused before processing (validation: `CE` / `CR`,
 *   or `AE` / `AR`), or the NAK sent when the handlers time out.
 */
export type HL7ResponseKind = 'accept' | 'application' | 'reply' | 'reject';

/** What a `beforeResponse` hook is told about the answer it is given. */
export interface HL7ResponseContext {
  /** What the answer is. */
  kind: HL7ResponseKind;
  /** The request answered: its message, socket, batch */
  request: HL7Request;
  /** The connection the answer goes out on */
  socket: HL7Socket;
  /** The error the answer reports, when it reports one */
  error?: Error;
}

/**
 * Called with an answer to a request before it is sent. See
 * `HL7Router.beforeResponse()`.
 *
 * @param response - The answer about to be sent.
 * @param context - What the answer is, the request and the socket.
 * @returns Nothing to send the answer (changed in place, or not), another
 * message to send instead, or `null` to send nothing. May be a promise.
 */
export type HL7ResponseHook = (
  response: HL7Message,
  context: HL7ResponseContext,
) =>
  | HL7Message
  | null
  | undefined
  | void
  | Promise<HL7Message | null | undefined | void>;
