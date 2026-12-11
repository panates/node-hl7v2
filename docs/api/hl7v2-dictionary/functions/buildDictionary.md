[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / buildDictionary

# buildDictionary()

```ts
function buildDictionary(version): HL7Dictionary;
```

Builds a new dictionary for a version from the package's generated data.
Each call returns a new dictionary object, with its own `segments`, `types`,
`messages` and `tables` records; the definitions in them are the same frozen,
shared objects `dictionaries` uses. Use it for a dictionary to change in
place without affecting `dictionaries`.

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

`version`

</td>
<td>

[`HL7Version`](../type-aliases/HL7Version.md)

</td>
<td>

The version to build

</td>
</tr>
</tbody>
</table>

## Returns

[`HL7Dictionary`](../classes/HL7Dictionary.md)

A new dictionary

## Throws

Error `No HL7 dictionary for version <version>` for a version with
  no data, such as `'2.0'`

## Example

```ts
const own = buildDictionary(HL7Version.v2_5);
own.overwriteTypes({ ST: { desc: 'String Data Type' } });
// dictionaries['2.5'].types.ST.desc is still 'String Data'
```
