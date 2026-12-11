[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7Error

# HL7Error

An error with an HL7 error code (table 0357) and a location in the message.
Parsing throws it and validation returns it; `HL7Message.createNak()` and
`HL7Message.addError()` write it to MSA and ERR.

## Example

```ts
const error = new HL7Error('Unknown patient', {
  hl7ErrorCode: 204,
  appErrorCode: 'P01',
  segmentType: 'PID',
  fieldPosition: 3,
});
```

## Extends

- `Error`

## Extended by

- [`HL7ExchangeError`](../../hl7v2-net/classes/HL7ExchangeError.md)

## Constructors

### Constructor

```ts
new HL7Error(message, args?): HL7Error;
```

Creates the error. `ackCode`, `severity`, `appErrorCode` and `segmentType`
are set only when they are truthy. `hl7ErrorCode`, `line` and the position
properties are set whenever they are not `null` or `undefined`, so code 0
is kept.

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

`string`

</td>
<td>

The error text.

</td>
</tr>
<tr>
<td>

`args?`

</td>
<td>

[`ErrorArgs`](../namespaces/HL7Error/interfaces/ErrorArgs.md)

</td>
<td>

The code and the location.

</td>
</tr>
</tbody>
</table>

#### Returns

`HL7Error`

#### Overrides

`Error.constructor`

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-ackcode"></a> `ackCode?`

</td>
<td>

`"AE"` \| `"AR"`

</td>
<td>

`undefined`

</td>
<td>

The acknowledgment code a NAK for this error carries. It overrides the
choice `HL7Message.createNak()` makes from the error code.

</td>
</tr>
<tr>
<td>

<a id="property-apperrorcode"></a> `appErrorCode?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

The application's own error code, written to ERR-5.

</td>
</tr>
<tr>
<td>

<a id="property-componentposition"></a> `componentPosition?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The component position, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-fieldposition"></a> `fieldPosition?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The field position, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-hl7errorcode"></a> `hl7ErrorCode?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The HL7 error code, from table 0357 (see `HL7_ERROR_CODES`).

</td>
</tr>
<tr>
<td>

<a id="property-line"></a> `line?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The line of the input where parsing failed, from 1.

</td>
</tr>
<tr>
<td>

<a id="property-repetitionindex"></a> `repetitionIndex?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The field repetition, from 0. ERL-4 gets it counted from 1.

</td>
</tr>
<tr>
<td>

<a id="property-segmentsequence"></a> `segmentSequence?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The segment's occurrence among the message's segments of its type, from 1 (ERL-2)

</td>
</tr>
<tr>
<td>

<a id="property-segmenttype"></a> `segmentType?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

The ID of the segment the error is in.

</td>
</tr>
<tr>
<td>

<a id="property-severity"></a> `severity?`

</td>
<td>

`"E"` \| `"W"` \| `"I"`

</td>
<td>

`'E'`

</td>
<td>

Error, warning or information. Default `'E'`. Written to ERR-4.

</td>
</tr>
<tr>
<td>

<a id="property-subcomponentposition"></a> `subComponentPosition?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The sub-component position, from 1.

</td>
</tr>
</tbody>
</table>
