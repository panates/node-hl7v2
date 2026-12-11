[**node-hl7v2**](../README.md)

***

[node-hl7v2](../README.md) / hl7v2

# hl7v2

Parses, builds, validates and serializes HL7 v2 messages, versions 2.1 to
2.9.

- [HL7Message](classes/HL7Message.md) is a message: its segments, its delimiters and the
  dictionary of its version. Read one with [HL7Message.parse](classes/HL7Message.md#parse-1), write
  one with [HL7Message.toHL7String](classes/HL7Message.md#tohl7string).
- A message holds segments ([HL7Segment](classes/HL7Segment.md)), a segment fields
  ([HL7Field](classes/HL7Field.md)), a field repetitions ([HL7Repetition](classes/HL7Repetition.md)), a
  repetition components ([Hl7Component](classes/Hl7Component.md)) and a component
  sub-components ([Hl7SubComponent](classes/Hl7SubComponent.md)). Positions start at 1.
- [HL7MessageNode](classes/HL7MessageNode.md) is the message read as its structure: segments in
  their groups.
- Paths such as `PID-5.1` read and write values: [getPathValue](functions/getPathValue.md),
  [setPathValue](functions/setPathValue.md).
- Segments and messages convert to and from plain objects:
  [segmentToObject](functions/segmentToObject.md), [assignSegment](functions/assignSegment.md).
- [validateMessage](functions/validateMessage.md) checks a message against its dictionary.
- [HL7Batch](classes/HL7Batch.md) and [HL7BatchFile](classes/HL7BatchFile.md) hold batches (`BHS`, `FHS`).
- [hl7Escape](functions/hl7Escape.md) and [hl7UnEscape](functions/hl7UnEscape.md) handle escape sequences;
  [resolveHL7Encoding](functions/resolveHL7Encoding.md) and [encodeHL7String](functions/encodeHL7String.md) handle character
  sets.
- `HL7Error` carries an HL7 error code and the position of the error.

The parse and serialize options of each level extend those of the level
below it, so the options of a message apply down to its sub-components.

Everything `hl7v2-dictionary` exports is exported here too: the
dictionaries, `HL7Version`, the date and number conversions, the field
enums (`PIDSegment`) and the object types (`PIDObject`).

Guides: [Getting started](https://github.com/panates/node-hl7v2/blob/main/docs/getting-started.md),
[Messages](https://github.com/panates/node-hl7v2/blob/main/docs/messages.md), [Paths](https://github.com/panates/node-hl7v2/blob/main/docs/paths.md),
[Objects](https://github.com/panates/node-hl7v2/blob/main/docs/objects.md), [Validation](https://github.com/panates/node-hl7v2/blob/main/docs/validation.md),
[Encoding](https://github.com/panates/node-hl7v2/blob/main/docs/encoding.md), [TypeScript](https://github.com/panates/node-hl7v2/blob/main/docs/typescript.md).

## Namespaces

- [HL7Error](namespaces/HL7Error/README.md)

## Classes

- [HL7Batch](classes/HL7Batch.md)
- [HL7BatchFile](classes/HL7BatchFile.md)
- [Hl7Component](classes/Hl7Component.md)
- [HL7Error](classes/HL7Error.md)
- [HL7Field](classes/HL7Field.md)
- [HL7Message](classes/HL7Message.md)
- [HL7MessageNode](classes/HL7MessageNode.md)
- [HL7Repetition](classes/HL7Repetition.md)
- [HL7Segment](classes/HL7Segment.md)
- [Hl7SubComponent](classes/Hl7SubComponent.md)

## Interfaces

- [Hl7ComponentParseOptions](interfaces/Hl7ComponentParseOptions.md)
- [Hl7ComponentSerializeOptions](interfaces/Hl7ComponentSerializeOptions.md)
- [Hl7FieldParseOptions](interfaces/Hl7FieldParseOptions.md)
- [Hl7FieldSerializeOptions](interfaces/Hl7FieldSerializeOptions.md)
- [HL7MessageEncodeOptions](interfaces/HL7MessageEncodeOptions.md)
- [HL7MessageParseOptions](interfaces/HL7MessageParseOptions.md)
- [HL7MessageSerializeOptions](interfaces/HL7MessageSerializeOptions.md)
- [HL7Path](interfaces/HL7Path.md)
- [HL7RepetitionParseOptions](interfaces/HL7RepetitionParseOptions.md)
- [HL7RepetitionSerializeOptions](interfaces/HL7RepetitionSerializeOptions.md)
- [Hl7SegmentParseOptions](interfaces/Hl7SegmentParseOptions.md)
- [Hl7SegmentSerializeOptions](interfaces/Hl7SegmentSerializeOptions.md)
- [Hl7SubComponentParseOptions](interfaces/Hl7SubComponentParseOptions.md)
- [Hl7SubComponentSerializeOptions](interfaces/Hl7SubComponentSerializeOptions.md)
- [HL7ValidateOptions](interfaces/HL7ValidateOptions.md)

## Type Aliases

- [HL7CheckedPath](type-aliases/HL7CheckedPath.md)
- [HL7MessageObject](type-aliases/HL7MessageObject.md)
- [HL7MessageSegment](type-aliases/HL7MessageSegment.md)
- [HL7MessageSegmentObject](type-aliases/HL7MessageSegmentObject.md)

## Variables

- [COMPONENT\_SEPARATOR](variables/COMPONENT_SEPARATOR.md)
- [CR](variables/CR.md)
- [DEFAULT\_HL7\_CHARSET](variables/DEFAULT_HL7_CHARSET.md)
- [ESCAPE\_CHARACTER](variables/ESCAPE_CHARACTER.md)
- [FIELD\_SEPARATOR](variables/FIELD_SEPARATOR.md)
- [FS](variables/FS.md)
- [HL7\_CHARSET\_ENCODINGS](variables/HL7_CHARSET_ENCODINGS.md)
- [HL7\_ERROR\_CODES](variables/HL7_ERROR_CODES.md)
- [LF](variables/LF.md)
- [REPETITION\_SEPARATOR](variables/REPETITION_SEPARATOR.md)
- [SUBCOMPONENT\_SEPARATOR](variables/SUBCOMPONENT_SEPARATOR.md)
- [VT](variables/VT.md)

## Functions

- [assignSegment](functions/assignSegment.md)
- [charsetFromMSH18](functions/charsetFromMSH18.md)
- [detectByteOrderMark](functions/detectByteOrderMark.md)
- [encodeHL7String](functions/encodeHL7String.md)
- [findHL7Encoding](functions/findHL7Encoding.md)
- [findPathSegment](functions/findPathSegment.md)
- [getPathValue](functions/getPathValue.md)
- [hl7Escape](functions/hl7Escape.md)
- [hl7UnEscape](functions/hl7UnEscape.md)
- [isHeaderSegment](functions/isHeaderSegment.md)
- [parseHL7Path](functions/parseHL7Path.md)
- [resolveHL7Encoding](functions/resolveHL7Encoding.md)
- [segmentToObject](functions/segmentToObject.md)
- [setPathValue](functions/setPathValue.md)
- [validateMessage](functions/validateMessage.md)
