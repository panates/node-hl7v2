[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / HL7MessageSerializeOptions

# HL7MessageSerializeOptions

Options of `HL7Message.toHL7String()`: hooks that replace the serialized
text of a part. Each hook receives the part, the text it serializes to, and
the options, and returns the text to write.

## Example

```ts
// Mask patient names
msg.toHL7String({
  serializeField: (field, text) =>
    field.segment.segmentType === 'PID' && field.position === 5 ? 'XXX' : text,
});
```

## Extends

- [`Hl7SegmentSerializeOptions`](Hl7SegmentSerializeOptions.md)

## Extended by

- [`HL7MessageEncodeOptions`](HL7MessageEncodeOptions.md)

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-serializecomponent"></a> `serializeComponent?`

</td>
<td>

(`component`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a component's text. Called with the component and the text it
serializes to; returns the text to write.

</td>
</tr>
<tr>
<td>

<a id="property-serializefield"></a> `serializeField?`

</td>
<td>

(`field`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a field's text. Called with the field and the text it serializes
to; returns the text to write.

</td>
</tr>
<tr>
<td>

<a id="property-serializesegment"></a> `serializeSegment?`

</td>
<td>

(`segment`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a segment's text. Called by `HL7Segment.toHL7String()` with the
segment and its text; returns the text to write.

</td>
</tr>
<tr>
<td>

<a id="property-serializesubcomponent"></a> `serializeSubComponent?`

</td>
<td>

(`subComponent`, `serializedString`, `options?`) => `string`

</td>
<td>

Replaces a sub-component's text. Called for sub-components of composite
components, with the sub-component and the text it serializes to; returns
the text to write.

</td>
</tr>
</tbody>
</table>
