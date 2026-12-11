[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / findNearestHL7Version

# findNearestHL7Version()

```ts
function findNearestHL7Version(version): HL7Version;
```

The newest version in `dictionaries` that is not newer than the given one: a
message of version 2.5.2 is read with 2.5.1's definitions.

Versions are compared part by part (`2.5 < 2.5.1 < 2.10`), using each part's
leading digits, so a version read from a message may carry trailing debris.
A version older than every dictionary gets the oldest (`'2.1'`); one newer
than every dictionary gets the newest (`'2.9'`). The candidates are the keys
of `dictionaries`, so a key added there is a candidate too.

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

The version to match

</td>
</tr>
</tbody>
</table>

## Returns

[`HL7Version`](../type-aliases/HL7Version.md)

The version of the dictionary to use

## Example

```ts
findNearestHL7Version('2.5.2' as HL7Version); // '2.5.1'
findNearestHL7Version('2.0' as HL7Version); // '2.1'
findNearestHL7Version('2.10' as HL7Version); // '2.9'
```
