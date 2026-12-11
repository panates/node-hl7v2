[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7Router

# HL7Router

A stack of handlers and error handlers. `HL7Server` and `Hl7Client` each
hold one and pass their `use()` calls to it. A router of your own groups
handlers, and is added to a server, a client or another router with
`use()`.

## Example

```ts
const adt = new HL7Router();
adt.use('ADT^A01', req => admit(req.message));
adt.use('ADT^A03', req => discharge(req.message));
adt.onError(error => console.error(error));

server.use('ADT', adt);
```

## Constructors

### Constructor

```ts
new HL7Router(): HL7Router;
```

#### Returns

`HL7Router`

## Accessors

### responseHooks

#### Get Signature

```ts
get responseHooks(): HL7ResponseHook[];
```

The `beforeResponse` hooks of this router and of the routers added to
it, in the order they run. `HL7Server` and `Hl7Client` give them to each
request.

##### Returns

[`HL7ResponseHook`](../type-aliases/HL7ResponseHook.md)[]

## Methods

### beforeResponse()

```ts
beforeResponse(hook): void;
```

Adds a hook called with every answer to a request before it is sent:
accept and application acknowledgments, NAKs for messages refused or not
processed in time, and the replies handlers send with `req.send()` (in a
batch, each message of the reply batch). Not messages sent with
`sendMessage()` or `sendBatch()`, the envelope of a reply batch, or the
NAK for a frame that could not be parsed. Use it for a peer that reads
acknowledgments its own way.

- The hook gets the answer and an [HL7ResponseContext](../interfaces/HL7ResponseContext.md). It returns
  nothing to send the answer, changed in place or not; another
  `HL7Message` to send instead; or `null` to send nothing.
- Hooks run in the order added, each given what the one before returned;
  `null` ends the chain. The router's own hooks run first, then those of
  the routers added to it with `use()`, which run only for the messages
  those take (a filter given with the router applies).
- A hook may return a promise. The answer waits for it, and the answers
  to a request go out in the order they were given.
- A hook that throws is passed over and the error reported: `HL7Server`
  and `Hl7Client` emit it as `error`. The answer is not lost.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`hook`

</td>
<td>

[`HL7ResponseHook`](../type-aliases/HL7ResponseHook.md)

</td>
<td>

The hook.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```ts
router.beforeResponse(async (ack, { kind, request }) => {
  await audit(request.message.controlId, kind, ack.get('MSA-1'));
});
```

***

### handle()

```ts
handle(
   req, 
   res, 
   callback
): void;
```

Runs the handlers for a request, then finishes it. When the chain ended
with an error, it calls `res.failed(error)`. It sends the accept
acknowledgment still held back. When the request is not answered yet
(`res.finished` is `false`) and `res.acknowledgmentWanted`, it sends
`res.message` with `req.send()`. Then it calls `callback` with the error,
if any, and `res.dispose()`. The callback is called once. `HL7Server` and
`Hl7Client` call this method; it is public for running a router outside
them.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`req`

</td>
<td>

[`HL7Request`](HL7Request.md)

</td>
<td>

The request.

</td>
</tr>
<tr>
<td>

`res`

</td>
<td>

[`HL7Response`](HL7Response.md)

</td>
<td>

Its response.

</td>
</tr>
<tr>
<td>

`callback`

</td>
<td>

(`err?`) => `void`

</td>
<td>

Called once the request is finished.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### onError()

```ts
onError(handler, priority?): void;
```

Adds an error handler, or another router's error handlers. They run in
ascending `priority` when a handler throws or calls `next(error)`. One
declared with fewer than four parameters is awaited and the next one
runs. One declared with `next` continues with `next()`, or replaces the
error with `next(otherError)`. After the last one, the request ends with
the error: `res.failed(error)` makes the answer a NAK unless one was sent
already, and the error goes to the caller of `handle()`.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`handler`

</td>
<td>

 \| `HL7Router` \| [`HL7ErrorMiddleware`](../type-aliases/HL7ErrorMiddleware.md)

</td>
<td>

`undefined`

</td>
<td>

The error handler, or a router.

</td>
</tr>
<tr>
<td>

`priority?`

</td>
<td>

`number`

</td>
<td>

`0`

</td>
<td>

The order the handler runs in. Default `0`.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### use()

#### Call Signature

```ts
use(handler, priority?): void;
```

Adds a handler, or another router's handlers, for every message, or,
given a filter first, for the messages it matches (see
[HL7MessageFilter](../type-aliases/HL7MessageFilter.md)). A function as the first argument is taken as a
filter when a second argument follows that is not a number.

Handlers run in ascending numeric `priority` (default `0`; negative
values run earlier), then in the order they were added. A router added
with `use()` contributes its handlers at the priority it is added with,
in its own order. Its error handlers are not taken over: add the router
with `onError()` for that. A filter given with a router applies to each
of its handlers.

A handler declared with fewer than three parameters (`(req, res)`) is
called and awaited, and the next one runs after it. A handler declared
with `next` (`(req, res, next)`) must call `next()` to continue; one that
does not ends the chain.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`handler`

</td>
<td>

`HL7Router` \| [`HL7Middleware`](../type-aliases/HL7Middleware.md)

</td>
<td>

The handler, or a router.

</td>
</tr>
<tr>
<td>

`priority?`

</td>
<td>

`number`

</td>
<td>

The order the handler runs in. Default `0`.

</td>
</tr>
</tbody>
</table>

##### Returns

`void`

##### Example

```ts
router.use('ADT^A01', handler);
router.use((req, res, next) => {
  if (req.message.get('MSH-11') !== 'P') return next(new Error('Not production'));
  next();
}, -1);
router.use(req => req.message.messageType.startsWith('Z'), zHandler);
```

#### Call Signature

```ts
use(
   filter, 
   handler, 
   priority?
): void;
```

Adds a handler, or a router's handlers, for the messages `filter`
matches. See the form without a filter for the order handlers run in.

##### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`filter`

</td>
<td>

[`HL7MessageFilter`](../type-aliases/HL7MessageFilter.md)

</td>
<td>

Which messages the handler takes. See
[HL7MessageFilter](../type-aliases/HL7MessageFilter.md).

</td>
</tr>
<tr>
<td>

`handler`

</td>
<td>

`HL7Router` \| [`HL7Middleware`](../type-aliases/HL7Middleware.md)

</td>
<td>

The handler, or a router.

</td>
</tr>
<tr>
<td>

`priority?`

</td>
<td>

`number`

</td>
<td>

The order the handler runs in. Default `0`.

</td>
</tr>
</tbody>
</table>

##### Returns

`void`
