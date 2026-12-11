[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-net](../README.md) / HL7BatchReplies

# HL7BatchReplies

Where the answers to the messages of one received batch go instead of the
socket: they are kept for the reply batch (`req.batch`). A response that
watches for its request being answered is told, as the socket's `send`
event tells it.

## Constructors

### Constructor

```ts
new HL7BatchReplies(): HL7BatchReplies;
```

#### Returns

`HL7BatchReplies`

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Modifier</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-listeners"></a> `listeners`

</td>
<td>

`readonly`

</td>
<td>

`Set`\<(`message`) => `void`\>

</td>
<td>

`...`

</td>
<td>

Called with each message sent into this object.

</td>
</tr>
<tr>
<td>

<a id="property-messages"></a> `messages`

</td>
<td>

`readonly`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)\<[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)\>[]

</td>
<td>

`[]`

</td>
<td>

The answers gathered so far.

</td>
</tr>
</tbody>
</table>

## Methods

### send()

```ts
send(message): void;
```

Adds a message to `messages` and calls the listeners.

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

`message`

</td>
<td>

[`HL7Message`](../../hl7v2/classes/HL7Message.md)

</td>
<td>

The answer.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`
