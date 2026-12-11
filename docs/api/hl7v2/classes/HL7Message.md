[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7Message

# HL7Message\<V\>

An HL7 v2 message: an ordered list of segments, the delimiters it is written
with, and the dictionary of its version.

`V` is the message's version when the compiler knows it: `new HL7Message('2.5')`,
`HL7Message.parse(text, { version: '2.5' })`, `msg.asVersion('2.5')`. It
types segments, segment objects, message objects and paths by that version's
definitions. Without it (`HL7Version`), any field, component and path is
accepted, and objects are typed as the union of every version.

## Example

```ts
import { HL7Message } from 'hl7v2';

const msg = new HL7Message('2.5');
msg.toHL7String();
// "MSH|^~\&|||||20250102060405.123+0300|||a37f27c6|P|2.5||||||UNICODE UTF-8\r"
```

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-v"></a> `V` *extends* [`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
<td>

[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
</tr>
</tbody>
</table>

## Constructors

### Constructor

```ts
new HL7Message<V>(version?, dictionaries?): HL7Message<V>;
```

Creates a message with only an MSH segment, filled as `clear()` fills it.
The message is read with the dictionary of its version, or of the nearest
version below it (`findNearestHL7Version()`: 2.5.2 is read as 2.5.1).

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

`version?`

</td>
<td>

`V`

</td>
<td>

The message's version. Default `'2.7.1'`.

</td>
</tr>
<tr>
<td>

`dictionaries?`

</td>
<td>

`Record`\<`string`, [`HL7Dictionary`](../../hl7v2-dictionary/classes/HL7Dictionary.md)\>

</td>
<td>

Dictionaries by version. They replace the default
  dictionaries of `hl7v2-dictionary` for their versions only; a version
  the map does not have takes the default dictionary.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Message`\<`V`\>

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

<a id="property-componentseparator"></a> `componentSeparator`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`COMPONENT_SEPARATOR`

</td>
<td>

The component separator, the first character of MSH-2. Default `^`.

</td>
</tr>
<tr>
<td>

<a id="property-escapecharacter"></a> `escapeCharacter`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`ESCAPE_CHARACTER`

</td>
<td>

The escape character, the third character of MSH-2. Default a backslash.

</td>
</tr>
<tr>
<td>

<a id="property-fieldseparator"></a> `fieldSeparator`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`FIELD_SEPARATOR`

</td>
<td>

The field separator, MSH-1. Default `|`.

</td>
</tr>
<tr>
<td>

<a id="property-repetitionseparator"></a> `repetitionSeparator`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`REPETITION_SEPARATOR`

</td>
<td>

The repetition separator, the second character of MSH-2. Default `~`.

</td>
</tr>
<tr>
<td>

<a id="property-subcomponentseparator"></a> `subComponentSeparator`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`SUBCOMPONENT_SEPARATOR`

</td>
<td>

The sub-component separator, the fourth character of MSH-2. Default `&`.

</td>
</tr>
<tr>
<td>

<a id="property-truncationcharacter"></a> `truncationCharacter?`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

The truncation character, the fifth encoding character of v2.7 and later
(`#`), when the parsed MSH-2 declares one. It is written back after the
other four.

</td>
</tr>
<tr>
<td>

<a id="property-encodingmapping"></a> ~~`encodingMapping`~~

</td>
<td>

`static readonly`

</td>
<td>

`Record`\<`string`, `string`\>

</td>
<td>

`HL7_CHARSET_ENCODINGS`

</td>
<td>

The same object as `HL7_CHARSET_ENCODINGS`.

**Deprecated**

Use `HL7_CHARSET_ENCODINGS`.

</td>
</tr>
</tbody>
</table>

## Accessors

### charset

#### Get Signature

```ts
get charset(): string | undefined;
```

The character set the message is encoded with: the first component of the
first non-empty repetition of MSH-18. A new message of 2.3 or later has
`UNICODE UTF-8` (`DEFAULT_HL7_CHARSET`). A message of 2.1 or 2.2, which
have no MSH-18, and a parsed message without MSH-18 have `undefined`.

##### Returns

`string` \| `undefined`

***

### controlId

#### Get Signature

```ts
get controlId(): string;
```

MSH-10, the message control ID, as HL7 text.

##### Returns

`string`

***

### dictionary

#### Get Signature

```ts
get dictionary(): HL7Dictionary;
```

The dictionary the message is read with: that of `version`, or of the
nearest version below it.

##### Returns

[`HL7Dictionary`](../../hl7v2-dictionary/classes/HL7Dictionary.md)

***

### header

#### Get Signature

```ts
get header(): HL7MessageSegment<V, "MSH">;
```

The MSH segment.

##### Returns

[`HL7MessageSegment`](../type-aliases/HL7MessageSegment.md)\<`V`, `"MSH"`\>

***

### messageType

#### Get Signature

```ts
get messageType(): string;
```

MSH-9.1 and MSH-9.2 joined with `^`, such as `'ORU^R01'`, or `'ACK^'`
when MSH-9.2 is empty. MSH-9.3 is not included. An empty string when
MSH-9 is empty, as in a new message.

##### Returns

`string`

***

### segments

#### Get Signature

```ts
get segments(): HL7Segment<number, Record<string, any>, {
[field: number]: number;
}>[];
```

All segments, in order. The array itself can be changed.

##### Returns

[`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{
\[`field`: `number`\]: `number`;
\}\>[]

***

### structureName

#### Get Signature

```ts
get structureName(): string | undefined;
```

The name of the message structure the message follows: the one MSH-9.3
names when the dictionary has it (`ADT^A04^ADT_A01` is an `ADT_A01`).
Otherwise MSH-9.1 and MSH-9.2 joined with `_` (`ADT_A04`), when the
dictionary has that name. `undefined` when the dictionary has neither.

##### Returns

`string` \| `undefined`

***

### version

#### Get Signature

```ts
get version(): HL7Version;
```

The version the message was created or parsed with: MSH-12 of a parsed
message.

##### Returns

[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

## Methods

### addError()

```ts
addError(error): void;
```

Adds an ERR segment for the error, laid out as the message's version
defines ERR, and adds an MSA when the message has none. MSA-3 is set to
the error's text when it is empty. The code is the error's `hl7ErrorCode`,
or 207 (application internal error).

- From 2.5 (ERR-3 defined): ERR-2 holds the location from the `HL7Error`
  (segment ID, segment sequence, field position, repetition counted from 1,
  component, sub-component). ERR-3 holds the code, its table 0357 text,
  `HL70357`, and the error's text as original text (ERR-3.9). ERR-4 is the
  severity (default `E`), ERR-5 `appErrorCode` or the error's `code`
  property. When `NODE_ENV` starts with `dev`, ERR-7 (diagnostic
  information) holds the stack.
- Before 2.5, when ERR-1 is an ELD composite (2.2 to 2.4): ERR-1 holds the
  segment ID, sequence, field position, and the coded error (code, table
  text or the error's text, `HL70357`, and the error's text as alternate
  text).
- When ERR-1 is a primitive ID (2.1): ERR-1 holds the code alone.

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

`error`

</td>
<td>

`string` \| `Error`

</td>
<td>

The error, or its text.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### addSegment()

```ts
addSegment<S>(segmentType, index?): HL7MessageSegment<V, S>;
```

Creates a segment and adds it to the message. The segment's definition
comes from the message's dictionary; an unknown type (a Z segment) gets no
field definitions, and its fields are read as `ST`.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-s"></a> `S` *extends* `string`

</td>
</tr>
</tbody>
</table>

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

`segmentType`

</td>
<td>

`S`

</td>
<td>

The segment ID, such as `'PID'`.

</td>
</tr>
<tr>
<td>

`index?`

</td>
<td>

`number`

</td>
<td>

Where to insert it in `segments`. Default: at the end. An
  index not less than the segment count also adds it at the end.

</td>
</tr>
</tbody>
</table>

#### Returns

[`HL7MessageSegment`](../type-aliases/HL7MessageSegment.md)\<`V`, `S`\>

The new segment.

#### Example

```ts
const pid = msg.addSegment('PID');
pid.field(PIDSegment.PatientName).setValue('DOE', 1);
```

***

### assign()

```ts
assign<K>(object): this;
```

Sets the message from an object shaped as `toObject()` gives it. MSH is
assigned with `HL7Segment.assign()`, so its fields not given are kept.
Every other segment is removed, and the object's segments are added in the
order the structure has them. The structure is the one MSH-9 names after
MSH is assigned.

In a group's object, a Z segment key (`Z` and two letters or digits) that
the group's definition does not have is written after that group's own
segments, where `toObject()` puts it. A top-level key the structure has no
place for, and that looks like a segment ID (`[A-Z][A-Z0-9]{2}`), is added
at the end as segments of that type.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-k"></a> `K` *extends* `string`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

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

`object`

</td>
<td>

`NoInfer`\<[`HL7MessageObject`](../type-aliases/HL7MessageObject.md)\<`V`, `K`\>\>

</td>
<td>

The message as an object.

</td>
</tr>
</tbody>
</table>

#### Returns

`this`

The message, for chaining.

#### Example

```ts
const msg = new HL7Message('2.5');
msg.assign<'ADT_A01'>({
  MSH: { MessageType: { MessageCode: 'ADT', TriggerEvent: 'A01', MessageStructure: 'ADT_A01' } },
  EVN: { RecordedDateTime: { Time: '20250102' } },
  PID: { SetID: 1, PatientName: [{ FamilyName: { Surname: 'DOE' }, GivenName: 'JOHN' }] },
  PV1: { PatientClass: 'I' },
});
```

***

### asVersion()

```ts
asVersion<W>(version): HL7Message<W>;
```

Returns the same message, typed as of the given version, so segments,
objects and paths are typed by that version's definitions.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-w"></a> `W` *extends* [`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
</tr>
</tbody>
</table>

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

`version`

</td>
<td>

`W`

</td>
<td>

The version.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Message`\<`W`\>

This message.

#### Throws

`HL7Error` with code 203 when `hasVersion(version)` is false.

#### Example

```ts
const msg = HL7Message.parse(text).asVersion('2.5');
msg.getSegmentObject('PID')?.PatientName; // typed by 2.5's PID
```

***

### buildStructureTree()

```ts
buildStructureTree(): HL7MessageNode;
```

Builds the message's structure tree from the dictionary: a root node named
after the structure (`structureName`, or MSH-9.1 and MSH-9.2 joined with
`_`), holding segments and group nodes in order.

Segments are matched in order and greedily, without backtracking. A group
repeats while it matches; a choice takes one of its alternatives each time
it occurs; the placeholders `anyHL7Segment` and `anyZSegment` match any
segment and any Z segment. Z segments are left out of the match, then each
is put back after the segment before it, in that segment's group (a Z
segment first in the message goes at the end of the root). A structure
with an `anyZSegment` or `anyHL7Segment` placeholder matches Z segments in
place instead. Other segments left over are added to the root. When the
dictionary has no definition for the structure, the root is named
`MESSAGE` and holds every segment.

#### Returns

[`HL7MessageNode`](HL7MessageNode.md)

The root node.

#### Example

```ts
const tree = msg.buildStructureTree();
const obx = tree.getNode('PATIENT_RESULT')?.getNode('ORDER_OBSERVATION')
  ?.getNode('OBSERVATION', 1)?.getSegment('OBX');
```

***

### clear()

```ts
clear(version?): void;
```

Removes every segment and resets the delimiters to their defaults, then
adds an MSH. The MSH gets MSH-1 and MSH-2 (the delimiters), MSH-7 (the
current date and time), MSH-10 (a random 8-character ID), MSH-11 (`P`),
MSH-12 (the version) and, when the version's MSH defines it (2.3 and
later), MSH-18 (`UNICODE UTF-8`).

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

`version?`

</td>
<td>

[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
<td>

The version to change the message to, with its
  dictionary. Default: the current version.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### createAck()

```ts
createAck(ackCode?, textMessage?): HL7Message;
```

Creates an acknowledgment of this message: MSH and MSA. MSA-1 is
`ackCode`, MSA-2 this message's MSH-10, and MSA-3 `textMessage` when it is
given. The header is filled from this message: sending and receiving
application and facility swapped; the delimiters, MSH-11 (processing ID)
and the version kept; MSH-18 copied when this message has a character set
(otherwise, from 2.3, the ACK's own `UNICODE UTF-8` is kept); MSH-9 is
`ACK`, this message's trigger event and, from 2.5, the structure `ACK`;
MSH-10 a new ID.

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

`ackCode?`

</td>
<td>

[`AcknowledgmentCode`](../../hl7v2-dictionary/type-aliases/AcknowledgmentCode.md)

</td>
<td>

`'AA'`

</td>
<td>

The acknowledgment code. Default `'AA'`.

</td>
</tr>
<tr>
<td>

`textMessage?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

The text for MSA-3.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Message`

The acknowledgment, untyped (`HL7Message`).

#### Example

```ts
const ack = msg.createAck(); // MSA|AA|<control ID>
const ae = msg.createAck('AE', 'Patient not found');
```

***

### createNak()

```ts
createNak(errors, kind?): HL7Message;
```

Creates a negative acknowledgment of this message, with the same header as
`createAck()`, an MSA, and one ERR segment per error (added with
`addError()`). MSA-3 is the first error's text.

MSA-1 is `AR` (reject) when an error says the message cannot be taken at
all, otherwise `AE` (error). An error rejects the message when it is an
`HL7Error` with `ackCode: 'AR'`, or one without `ackCode` whose
`hl7ErrorCode` is 200 to 203 (unsupported message type, event, processing
ID or version). With `kind` `'accept'` the codes are `CR` and `CE`.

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

`errors`

</td>
<td>

(`string` \| `Error`)[]

</td>
<td>

`undefined`

</td>
<td>

The errors to report.

</td>
</tr>
<tr>
<td>

`kind?`

</td>
<td>

`"application"` \| `"accept"`

</td>
<td>

`'application'`

</td>
<td>

`'application'` (the default) for an application
  acknowledgment, `'accept'` for an enhanced-mode accept acknowledgment.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Message`

The negative acknowledgment, untyped (`HL7Message`).

#### Example

```ts
const nak = msg.createNak([
  new HL7Error('Patient ID missing', { hl7ErrorCode: 101, segmentType: 'PID', fieldPosition: 3 }),
]);
// MSA|AE|MSG0001|Patient ID missing
// ERR||PID^^3|101^Required field missing^HL70357^^^^^^Patient ID missing|E
```

***

### get()

```ts
get<P>(path): any;
```

Returns the value at a path: `'PID-5-1'`, `'OBX(2)-5'`, `'PID-3(1)-1'`,
`'/PATIENT_RESULT/ORDER_OBSERVATION(1)/OBX(0)-5'` (see `HL7Path`). A path
that ends at a segment or a field gives its first component's value; one
that ends at a component gives its first sub-component's. For a message of
a known version, a path that names a field, component or sub-component the
version does not define is a compile error.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-p"></a> `P` *extends* `string`

</td>
</tr>
</tbody>
</table>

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

`path`

</td>
<td>

[`HL7CheckedPath`](../type-aliases/HL7CheckedPath.md)\<`V`, `P`\>

</td>
<td>

The path.

</td>
</tr>
</tbody>
</table>

#### Returns

`any`

The value, or `undefined` when the segment, field or repetition
  is not there.

#### Throws

`Error` when the path is not valid.

#### Example

```ts
msg.get('PID-5-1'); // 'DOE'
msg.get('PID-3(1)-1'); // ID of PID-3's second repetition
msg.get('OBX(1)-5'); // value of the second OBX
msg.get('/PATIENT_RESULT/ORDER_OBSERVATION/OBSERVATION(1)/OBX-5');
```

***

### getDate()

```ts
getDate<P>(path): Date | undefined;
```

Returns the value at a path (see `get()`) as a `Date`. A `Date` value is
returned as it is; a DT, DTM or TS string is parsed with
`parseHL7DateTime()`, in its offset, or as local time without one.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-p-1"></a> `P` *extends* `string`

</td>
</tr>
</tbody>
</table>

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

`path`

</td>
<td>

[`HL7CheckedPath`](../type-aliases/HL7CheckedPath.md)\<`V`, `P`\>

</td>
<td>

The path.

</td>
</tr>
</tbody>
</table>

#### Returns

`Date` \| `undefined`

The date, or `undefined` when the value is empty.

#### Throws

`TypeError` when the value is not a valid HL7 date/time.

#### Example

```ts
msg.getDate('PID-7'); // date of birth
```

***

### getSegment()

```ts
getSegment<S>(segmentType, indexOrAfter?): 
  | HL7MessageSegment<V, S>
  | undefined;
```

Returns a segment of the given type.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-s-1"></a> `S` *extends* `string`

</td>
</tr>
</tbody>
</table>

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

`segmentType`

</td>
<td>

`S`

</td>
<td>

The segment ID.

</td>
</tr>
<tr>
<td>

`indexOrAfter?`

</td>
<td>

 \| `number` \| [`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{ \[`field`: `number`\]: `number`; \}\>

</td>
<td>

Without it, the first segment of the type is
  returned. With a number, the one at that index among the segments of the
  type (from 0). With a segment, the next one of the type after it.

</td>
</tr>
</tbody>
</table>

#### Returns

  \| [`HL7MessageSegment`](../type-aliases/HL7MessageSegment.md)\<`V`, `S`\>
  \| `undefined`

The segment, or `undefined` when there is none.

#### Example

```ts
const firstObx = msg.getSegment('OBX');
const secondObx = msg.getSegment('OBX', 1);
const nextObx = msg.getSegment('OBX', firstObx);
```

***

### getSegmentFromLast()

```ts
getSegmentFromLast<S>(segmentType, indexOrAfter?): 
  | HL7MessageSegment<V, S>
  | undefined;
```

As `getSegment()`, searching from the last segment backwards: an index
counts from the last one, and a segment given returns the one before it.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-s-2"></a> `S` *extends* `string`

</td>
</tr>
</tbody>
</table>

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

`segmentType`

</td>
<td>

`S`

</td>
<td>

The segment ID.

</td>
</tr>
<tr>
<td>

`indexOrAfter?`

</td>
<td>

 \| `number` \| [`HL7Segment`](HL7Segment.md)\<`number`, `Record`\<`string`, `any`\>, \{ \[`field`: `number`\]: `number`; \}\>

</td>
<td>

An index from the last segment of the type, or the
  segment to search before.

</td>
</tr>
</tbody>
</table>

#### Returns

  \| [`HL7MessageSegment`](../type-aliases/HL7MessageSegment.md)\<`V`, `S`\>
  \| `undefined`

The segment, or `undefined` when there is none.

***

### getSegmentObject()

```ts
getSegmentObject<K>(segmentType, index?): 
  | HL7MessageSegmentObject<V, K>
  | undefined;
```

Returns the segment `getSegment(segmentType, index)` finds, as a plain
object (see `HL7Segment.toObject()`). The result is typed by the segment
ID, and for a message of a known version by that version's definitions.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-k-1"></a> `K` *extends* keyof [`HL7SegmentObjects`](../../hl7v2-dictionary/interfaces/HL7SegmentObjects.md)

</td>
</tr>
</tbody>
</table>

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

`segmentType`

</td>
<td>

`K`

</td>
<td>

The segment ID.

</td>
</tr>
<tr>
<td>

`index?`

</td>
<td>

`number`

</td>
<td>

The index among the segments of the type, from 0.

</td>
</tr>
</tbody>
</table>

#### Returns

  \| [`HL7MessageSegmentObject`](../type-aliases/HL7MessageSegmentObject.md)\<`V`, `K`\>
  \| `undefined`

The object, or `undefined` when there is no such segment.

#### Example

```ts
const pid = msg.getSegmentObject('PID');
pid?.PatientName?.[0]?.FamilyName?.Surname;
```

***

### hasVersion()

```ts
hasVersion(version): boolean;
```

Whether the message is read with the given version's definitions: true
when `findNearestHL7Version()` gives the same dictionary version for both.
A `2.5.2` message has version `2.5.1`; a `2.5` message does not.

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

`version`

</td>
<td>

[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
<td>

The version to compare with.

</td>
</tr>
</tbody>
</table>

#### Returns

`boolean`

***

### parse()

```ts
parse(input, options?): void;
```

Parses into this message: clears it, sets the delimiters and the version
from the input's MSH, and reads the segments. Unlike the static `parse()`,
it does not check the version.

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

`input`

</td>
<td>

`string` \| `Buffer`\<`ArrayBufferLike`\>

</td>
<td>

The message as a string or a `Buffer`.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`HL7MessageParseOptions`](../interfaces/HL7MessageParseOptions.md)

</td>
<td>

Parse options.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

`HL7Error` with code 100 and `line` 1 when the input does not start
  with MSH. With `options.strict`, `HL7Error` with code 102 for a value its
  data type cannot read. An error thrown while parsing carries `line`, the
  line number of the segment, from 1.

***

### set()

```ts
set<P>(path, value): this;
```

Sets the value at a path (see `get()` and `HL7Path`).

A segment the message does not have is added where the message structure
puts it: a missing NK1 goes before PV1 in an ADT_A01, and a path through
groups can add a group's next repetition, such as
`/ORDER_OBSERVATION/OBSERVATION(2)/OBX` after the last observation of that
order. Only the next occurrence can be added. A segment the structure does
not have (a Z segment, or one of a message whose structure is unknown) is
added after the last segment of the node the path reaches: at the end of
the message for a path without groups.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-p-2"></a> `P` *extends* `string`

</td>
</tr>
</tbody>
</table>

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

`path`

</td>
<td>

[`HL7CheckedPath`](../type-aliases/HL7CheckedPath.md)\<`V`, `P`\>

</td>
<td>

The path. It must name a field.

</td>
</tr>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
<td>

The value to set.

</td>
</tr>
</tbody>
</table>

#### Returns

`this`

The message, for chaining.

#### Throws

`Error` when the path is not valid, does not name a field, skips
  an occurrence (`OBX(3)` when there are two), or names a segment that,
  once added, would not be where the path says.

#### Example

```ts
msg.set('PID-5-2', 'JANE').set('NTE-3', 'note');
msg.set('/PATIENT_RESULT/ORDER_OBSERVATION/OBSERVATION(2)/OBX-5', '99');
```

***

### toBuffer()

```ts
toBuffer(options?): Buffer;
```

Serializes the message and encodes it with the character set in MSH-18
(`ASCII`, `8859/1`, `8859/9`, `UNICODE UTF-8` and so on), with
`encodeHL7String()`. A character the character set cannot represent is
transliterated to its closest ASCII form (`Şahin` becomes `Sahin` in
`ASCII`) instead of becoming `?`. A character set this library does not
know is encoded with `options.defaultCharset`, UTF-8 unless given.
`UNICODE UTF-16` is written big-endian after a byte order mark.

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

`options?`

</td>
<td>

[`HL7MessageEncodeOptions`](../interfaces/HL7MessageEncodeOptions.md)

</td>
<td>

Serialize hooks, and the default character set.

</td>
</tr>
</tbody>
</table>

#### Returns

`Buffer`

The encoded message.

#### Example

```ts
msg.header.field(MSHSegment.CharacterSet).setValue('ASCII');
const buf = msg.toBuffer();
```

***

### toHL7String()

```ts
toHL7String(options?): string;
```

Serializes the message: the segments joined with CR, with a CR after the
last. Empty segments are left out.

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

`options?`

</td>
<td>

[`HL7MessageSerializeOptions`](../interfaces/HL7MessageSerializeOptions.md)

</td>
<td>

Hooks that replace the text of a part.

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

The message as HL7 text.

***

### toObject()

```ts
toObject<K>(): HL7MessageObject<V, K>;
```

Returns the message as a plain object, shaped as its structure is:
segments by their IDs, groups by their names, and arrays where the
structure lets them repeat. Each segment is its `toObject()`.

A Z segment is in the object of the group it is in (see
`buildStructureTree()`), by its ID, as an array, unless the structure has
an `anyZSegment` or `anyHL7Segment` placeholder, which then takes it. Other
segments the structure has no place for are kept at the top level by their
IDs, as arrays. A message whose structure the dictionary does not know
gives its segments by their IDs: MSH as an object, every other segment as
an array.

`K` is the structure or message type (`'ORU_R01'`, `'ADT_A04'`). For a
message of a known version the result is typed by that structure in that
version.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-k-2"></a> `K` *extends* `string`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

[`HL7MessageObject`](../type-aliases/HL7MessageObject.md)\<`V`, `K`\>

The message as an object.

#### Example

```ts
const oru = HL7Message.parse(text, { version: '2.5' }).toObject<'ORU_R01'>();
for (const result of oru.PATIENT_RESULT ?? []) {
  for (const order of result.ORDER_OBSERVATION ?? []) {
    for (const { OBX } of order.OBSERVATION ?? []) {
      console.log(OBX?.ObservationIdentifier?.Text, OBX?.ObservationValue);
    }
  }
}
```

***

### validate()

```ts
validate(options?): HL7Error[];
```

Checks the message against its version's dictionary, with
`validateMessage()`. The problems are returned as `HL7Error`s that carry
the HL7 error code (table 0357), severity `E` and the location, ready for
`createNak()`:

- 100 segment sequence error: a required segment or group is missing, or a
  segment the structure has no place for. Z segments are let through.
- 101 required field missing: a field, or a component of a field that is
  there, the version marks required.
- 102 data type error: a value its type cannot read, or more repetitions
  than the field allows.
- 103 table value not found, only with `tables: true`: a code of an `ID`
  field that its HL7 table does not have.
- 104 value too long: a repetition longer than the field's maximum length.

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

`options?`

</td>
<td>

[`HL7ValidateOptions`](../interfaces/HL7ValidateOptions.md)

</td>
<td>

Which checks to run.

</td>
</tr>
</tbody>
</table>

#### Returns

[`HL7Error`](HL7Error.md)[]

The problems found; an empty array when there are none.

#### Example

```ts
const errors = msg.validate();
if (errors.length) reply = msg.createNak(errors);
```

***

### parse()

```ts
static parse<W>(input, options?): HL7Message<W>;
```

Parses a message from a string or a `Buffer`. A `Buffer` is decoded with
the character set MSH-18 names, or with the encoding of a byte order mark.
An MLLP start block (VT) is skipped and the data is cut at an end block
(FS). Segments end at CR; a message with no CR at all is split at LF. A
CR LF pair is read as one CR.

With `options.version`, the message must be of that version, as
`hasVersion()` decides it, and the result is typed by it.

#### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-w-1"></a> `W` *extends* [`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
<td>

[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
</tr>
</tbody>
</table>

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

`input`

</td>
<td>

`string` \| `Buffer`\<`ArrayBufferLike`\>

</td>
<td>

The message as a string or a `Buffer`.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`HL7MessageParseOptions`](../interfaces/HL7MessageParseOptions.md) & `object`

</td>
<td>

Parse options, and the version the message must be of.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Message`\<`W`\>

The message.

#### Throws

`HL7Error` with code 100 and `line` 1 when the input does not start
  with MSH; with code 203 when the message is not of `options.version`;
  with code 102 and the location, with `options.strict`, for a value its
  data type cannot read (without `strict` the value is kept as text, and
  `validate()` reports it). An error thrown while parsing carries `line`,
  the line number of the segment, from 1.

#### Example

```ts
const msg = HL7Message.parse(text, { version: '2.5' }); // HL7Message<'2.5'>
const any = HL7Message.parse(buffer, { defaultCharset: '8859/9' });
```

***

### parseRaw()

```ts
static parseRaw(input, defaultCharset?): object;
```

Reads a message's MSH line and decodes the input, without parsing the
segments. The input is decoded with the encoding of a byte order mark, or
of the character set MSH-18 names; one this library does not know is
decoded with `defaultCharset`, UTF-8 unless given.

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

`input`

</td>
<td>

`string` \| `Buffer`\<`ArrayBufferLike`\>

</td>
<td>

The message as a string or a `Buffer`.

</td>
</tr>
<tr>
<td>

`defaultCharset?`

</td>
<td>

`string`

</td>
<td>

The character set to use when MSH-18 is empty or
  unknown.

</td>
</tr>
</tbody>
</table>

#### Returns

`header`, the MSH line; the delimiters (`truncationCharacter`
  only when MSH-2 has a fifth character); `encoding`, the iconv-lite
  encoding used; `version`, MSH-12; `messageType`, MSH-9 as text; and
  `data`, the decoded text without MLLP framing.

<table>
<thead>
<tr>
<th align="left">Name</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`componentSeparator`

</td>
<td>

`string`

</td>
<td>

The first character of MSH-2.

</td>
</tr>
<tr>
<td>

`data`

</td>
<td>

`string`

</td>
<td>

The decoded text, without MLLP framing.

</td>
</tr>
<tr>
<td>

`encoding`

</td>
<td>

`string`

</td>
<td>

The iconv-lite encoding the input was decoded with.

</td>
</tr>
<tr>
<td>

`escapeCharacter`

</td>
<td>

`string`

</td>
<td>

The third character of MSH-2.

</td>
</tr>
<tr>
<td>

`fieldSeparator`

</td>
<td>

`string`

</td>
<td>

MSH-1.

</td>
</tr>
<tr>
<td>

`header`

</td>
<td>

`string`

</td>
<td>

The MSH line.

</td>
</tr>
<tr>
<td>

`messageType`

</td>
<td>

`string`

</td>
<td>

MSH-9 as text.

</td>
</tr>
<tr>
<td>

`repetitionSeparator`

</td>
<td>

`string`

</td>
<td>

The second character of MSH-2.

</td>
</tr>
<tr>
<td>

`subComponentSeparator`

</td>
<td>

`string`

</td>
<td>

The fourth character of MSH-2.

</td>
</tr>
<tr>
<td>

`truncationCharacter?`

</td>
<td>

`string`

</td>
<td>

The fifth character of MSH-2, when there is one.

</td>
</tr>
<tr>
<td>

`version`

</td>
<td>

[`HL7Version`](../../hl7v2-dictionary/type-aliases/HL7Version.md)

</td>
<td>

MSH-12.

</td>
</tr>
</tbody>
</table>

#### Throws

`HL7Error` with code 100 when the input does not start with MSH.
