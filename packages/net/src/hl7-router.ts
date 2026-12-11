import { compileFilter } from './helpers/message-filter.js';
import type { HL7Request } from './hl7-request.js';
import type { HL7Response } from './hl7-response.js';
import type {
  HL7ErrorMiddleware,
  HL7MessageFilter,
  HL7Middleware,
  HL7ResponseHook,
  NextFunction,
} from './types.js';

/** A router added for some messages only: its handlers run for those */
interface FilteredRouter {
  router: HL7Router;
  test: (req: HL7Request) => boolean;
}

/**
 * A stack of handlers and error handlers. `HL7Server` and `Hl7Client` each
 * hold one and pass their `use()` calls to it. A router of your own groups
 * handlers, and is added to a server, a client or another router with
 * `use()`.
 *
 * @example
 * ```ts
 * const adt = new HL7Router();
 * adt.use('ADT^A01', req => admit(req.message));
 * adt.use('ADT^A03', req => discharge(req.message));
 * adt.onError(error => console.error(error));
 *
 * server.use('ADT', adt);
 * ```
 */
export class HL7Router {
  /** The handlers and routers added with `use()`, by priority. */
  protected _handlerStack = new Map<
    number,
    (HL7Middleware | HL7Router | FilteredRouter)[]
  >();
  /** The error handlers and routers added with `onError()`, by priority. */
  protected _errorHandlerStack = new Map<
    number,
    (HL7ErrorMiddleware | HL7Router)[]
  >();
  /** The hooks added with `beforeResponse()`. */
  protected _responseHooks: HL7ResponseHook[] = [];
  /** Whether the flat lists must be built again before the next request. */
  protected _needPrepare = true;
  /** The handlers in the order they run, built by `_prepareStack()`. */
  declare protected _handlers: HL7Middleware[];
  /** The error handlers in the order they run, built by `_prepareStack()`. */
  declare protected _errorHandlers: HL7ErrorMiddleware[];
  /** The hooks in the order they run, built by `_prepareStack()`. */
  declare protected _hooks: HL7ResponseHook[];

  /**
   * Adds a handler, or another router's handlers, for every message, or,
   * given a filter first, for the messages it matches (see
   * {@link HL7MessageFilter}). A function as the first argument is taken as a
   * filter when a second argument follows that is not a number.
   *
   * Handlers run in ascending numeric `priority` (default `0`; negative
   * values run earlier), then in the order they were added. A router added
   * with `use()` contributes its handlers at the priority it is added with,
   * in its own order. Its error handlers are not taken over: add the router
   * with `onError()` for that. A filter given with a router applies to each
   * of its handlers.
   *
   * A handler declared with fewer than three parameters (`(req, res)`) is
   * called and awaited, and the next one runs after it. A handler declared
   * with `next` (`(req, res, next)`) must call `next()` to continue; one that
   * does not ends the chain.
   *
   * @param handler - The handler, or a router.
   * @param priority - The order the handler runs in. Default `0`.
   *
   * @example
   * ```ts
   * router.use('ADT^A01', handler);
   * router.use((req, res, next) => {
   *   if (req.message.get('MSH-11') !== 'P') return next(new Error('Not production'));
   *   next();
   * }, -1);
   * router.use(req => req.message.messageType.startsWith('Z'), zHandler);
   * ```
   */
  use(handler: HL7Middleware | HL7Router, priority?: number): void;
  /**
   * Adds a handler, or a router's handlers, for the messages `filter`
   * matches. See the form without a filter for the order handlers run in.
   *
   * @param filter - Which messages the handler takes. See
   * {@link HL7MessageFilter}.
   * @param handler - The handler, or a router.
   * @param priority - The order the handler runs in. Default `0`.
   */
  use(
    filter: HL7MessageFilter,
    handler: HL7Middleware | HL7Router,
    priority?: number,
  ): void;
  use(...args: any[]): void {
    let filter: HL7MessageFilter | undefined;
    if (
      typeof args[0] === 'string' ||
      Array.isArray(args[0]) ||
      (typeof args[0] === 'function' &&
        args[1] !== undefined &&
        typeof args[1] !== 'number')
    ) {
      filter = args.shift();
    }
    const [handler, priority = 0] = args as [
      HL7Middleware | HL7Router,
      number?,
    ];
    let entry: HL7Middleware | HL7Router | FilteredRouter = handler;
    if (filter !== undefined) {
      const test = compileFilter(filter);
      entry =
        handler instanceof HL7Router
          ? { router: handler, test }
          : filtered(handler, test);
    }
    let list = this._handlerStack.get(priority);
    if (!list) {
      list = [];
      this._handlerStack.set(priority, list);
    }
    list.push(entry);
    this._needPrepare = true;
  }

  /**
   * Adds an error handler, or another router's error handlers. They run in
   * ascending `priority` when a handler throws or calls `next(error)`. One
   * declared with fewer than four parameters is awaited and the next one
   * runs. One declared with `next` continues with `next()`, or replaces the
   * error with `next(otherError)`. After the last one, the request ends with
   * the error: `res.failed(error)` makes the answer a NAK unless one was sent
   * already, and the error goes to the caller of `handle()`.
   *
   * @param handler - The error handler, or a router.
   * @param priority - The order the handler runs in. Default `0`.
   */
  onError(handler: HL7ErrorMiddleware | HL7Router, priority = 0) {
    let list = this._errorHandlerStack.get(priority);
    if (!list) {
      list = [];
      this._errorHandlerStack.set(priority, list);
    }
    list.push(handler);
    this._needPrepare = true;
  }

  /**
   * Adds a hook called with every answer to a request before it is sent:
   * accept and application acknowledgments, NAKs for messages refused or not
   * processed in time, and the replies handlers send with `req.send()` (in a
   * batch, each message of the reply batch). Not messages sent with
   * `sendMessage()` or `sendBatch()`, the envelope of a reply batch, or the
   * NAK for a frame that could not be parsed. Use it for a peer that reads
   * acknowledgments its own way.
   *
   * - The hook gets the answer and an {@link HL7ResponseContext}. It returns
   *   nothing to send the answer, changed in place or not; another
   *   `HL7Message` to send instead; or `null` to send nothing.
   * - Hooks run in the order added, each given what the one before returned;
   *   `null` ends the chain. The router's own hooks run first, then those of
   *   the routers added to it with `use()`, which run only for the messages
   *   those take (a filter given with the router applies).
   * - A hook may return a promise. The answer waits for it, and the answers
   *   to a request go out in the order they were given.
   * - A hook that throws is passed over and the error reported: `HL7Server`
   *   and `Hl7Client` emit it as `error`. The answer is not lost.
   *
   * @param hook - The hook.
   *
   * @example
   * ```ts
   * router.beforeResponse(async (ack, { kind, request }) => {
   *   await audit(request.message.controlId, kind, ack.get('MSA-1'));
   * });
   * ```
   */
  beforeResponse(hook: HL7ResponseHook) {
    this._responseHooks.push(hook);
    this._needPrepare = true;
  }

  /**
   * The `beforeResponse` hooks of this router and of the routers added to
   * it, in the order they run. `HL7Server` and `Hl7Client` give them to each
   * request.
   */
  get responseHooks(): HL7ResponseHook[] {
    this._prepareStack();
    return this._hooks;
  }

  /**
   * Runs the handlers for a request, then finishes it. When the chain ended
   * with an error, it calls `res.failed(error)`. It sends the accept
   * acknowledgment still held back. When the request is not answered yet
   * (`res.finished` is `false`) and `res.acknowledgmentWanted`, it sends
   * `res.message` with `req.send()`. Then it calls `callback` with the error,
   * if any, and `res.dispose()`. The callback is called once. `HL7Server` and
   * `Hl7Client` call this method; it is public for running a router outside
   * them.
   *
   * @param req - The request.
   * @param res - Its response.
   * @param callback - Called once the request is finished.
   */
  handle(req: HL7Request, res: HL7Response, callback: (err?: Error) => void) {
    this._prepareStack();
    let callbackCalled = false;
    this._handle(req, res, err => {
      if (callbackCalled) return;
      callbackCalled = true;
      try {
        if (err) res.failed(err);
        /* Held back until processed: the accept acknowledgment goes first */
        req.sendAccept(res.error);
        this._finalHandler(req, res);
        callback(err);
      } catch (e: any) {
        callback(e instanceof Error ? e : new Error(e));
      } finally {
        res.dispose();
      }
    });
  }

  /**
   * Runs the handlers in order, then calls `callback`. An error goes to
   * `_handleError()`.
   *
   * @param req - The request.
   * @param res - Its response.
   * @param callback - Called when the chain ends, with its error if any.
   */
  protected _handle(
    req: HL7Request,
    res: HL7Response,
    callback: (err?: Error) => void,
  ) {
    let handlerIdx = -1;
    const next: NextFunction = async (err: any) => {
      if (err) {
        this._handleError(err, req, res, callback);
        return;
      }
      try {
        handlerIdx++;
        const handler = this._handlers[handlerIdx];
        if (!handler) return callback();
        if (handler.length < 3) {
          await (handler as any)(req, res);
          next();
          return;
        }
        await (handler as Function)(req, res, next);
      } catch (e: any) {
        this._handleError(e, req, res, callback);
      }
    };
    next();
  }

  /**
   * Runs the error handlers in order, then calls `callback` with the error.
   *
   * @param error - The error a handler threw or passed to `next()`.
   * @param req - The request.
   * @param res - Its response.
   * @param callback - Called with the error once the error handlers ran.
   */
  protected _handleError(
    error: any,
    req: HL7Request,
    res: HL7Response,
    callback: (err?: any) => void,
  ) {
    let handlerIdx = -1;
    const next: NextFunction = async (err: any) => {
      if (err) error = err;
      try {
        handlerIdx++;
        const handler = this._errorHandlers[handlerIdx];
        if (!handler) return callback(error);
        if (handler.length < 4) {
          await (handler as any)(error, req, res);
          next();
          return;
        }
        await (handler as Function)(error, req, res, next);
      } catch (e: any) {
        callback(e);
      }
    };
    return next(error);
  }

  /**
   * Builds the flat lists of handlers, error handlers and hooks from the
   * stacks, sorted by priority, with the routers added to this one expanded.
   * Does nothing when nothing was added since the last call.
   */
  protected _prepareStack() {
    if (!this._needPrepare) return;
    this._needPrepare = false;
    this._handlers = [];
    this._errorHandlers = [];
    this._hooks = [...this._responseHooks];
    Array.from(this._handlerStack.keys())
      .sort((a, b) => a - b)
      .forEach(p => {
        const list = this._handlerStack.get(p);
        for (const x of list!) {
          if (x instanceof HL7Router) {
            x._prepareStack();
            this._handlers.push(...x._handlers);
            this._hooks.push(...x._hooks);
          } else if (typeof x === 'object') {
            x.router._prepareStack();
            this._handlers.push(
              ...x.router._handlers.map(h => filtered(h, x.test)),
            );
            this._hooks.push(
              ...x.router._hooks.map(
                (hook): HL7ResponseHook =>
                  (response, context) =>
                    x.test(context.request)
                      ? hook(response, context)
                      : undefined,
              ),
            );
          } else {
            this._handlers.push(x);
          }
        }
      });
    Array.from(this._errorHandlerStack.keys())
      .sort((a, b) => a - b)
      .forEach(p => {
        const list = this._errorHandlerStack.get(p);
        for (const x of list!) {
          if (x instanceof HL7Router) {
            x._prepareStack();
            this._errorHandlers.push(...x._errorHandlers);
          } else {
            this._errorHandlers.push(x);
          }
        }
      });
  }

  /**
   * Sends `res.message` unless the request is answered already, or its
   * MSH-16 asks for no such acknowledgment.
   *
   * @param req - The request.
   * @param res - Its response.
   */
  protected _finalHandler(req: HL7Request, res: HL7Response) {
    if (!res.finished && res.acknowledgmentWanted) {
      req.send(res.message, 'application', res.error);
    }
  }
}

/** A handler that runs for the messages the test accepts and passes the others on */
function filtered(
  handler: HL7Middleware,
  test: (req: HL7Request) => boolean,
): HL7Middleware {
  return async (req: HL7Request, res: HL7Response, next: NextFunction) => {
    if (!test(req)) return next();
    if (handler.length < 3) {
      await (handler as any)(req, res);
      return next();
    }
    return (handler as any)(req, res, next);
  };
}
