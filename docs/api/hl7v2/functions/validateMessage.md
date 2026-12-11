[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / validateMessage

# validateMessage()

```ts
function validateMessage(message, options?): HL7Error[];
```

Checks a message against its version's dictionary: what
`HL7Message.validate()` does. It returns `HL7Error`s that carry the HL7
error code (table 0357), severity `E` and the location, ready for a NAK:

- 100 segment sequence error: a required segment or group is missing, or a
  segment the structure has no place for. Z segments are let through.
- 101 required field missing: a field, or a component of a field that is
  there, the version marks required.
- 102 data type error: a value its type cannot read, or more repetitions
  than the field allows.
- 103 table value not found, only with `tables: true`: a code of an `ID`
  field that its HL7 table does not have.
- 104 value too long: a repetition longer than the field's maximum length.

Fields are checked first (unless `options.fields` is `false`), then the
structure (unless `options.structure` is `false`). The structure is checked
only when the dictionary has the message's `structureName`, and is matched
as `HL7Message.buildStructureTree()` matches it: in order, greedily, without
backtracking. MSH-1 and MSH-2 are not checked. OBX-5 is checked as the data
type OBX-2 names.

## Parameters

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

[`HL7Message`](../classes/HL7Message.md)\<`any`\>

</td>
<td>

The message.

</td>
</tr>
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

## Returns

[`HL7Error`](../classes/HL7Error.md)[]

The problems found; an empty array when there are none.
