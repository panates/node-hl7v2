[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2](../README.md) / parseHL7Path

# parseHL7Path()

```ts
function parseHL7Path(path): HL7Path;
```

Parses a path (see `HL7Path`). A leading `.` after the first `/` is ignored
(`/.PID-5`). The segment ID must be three characters: an uppercase letter
followed by uppercase letters or digits.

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

`path`

</td>
<td>

`string`

</td>
<td>

The path text.

</td>
</tr>
</tbody>
</table>

## Returns

[`HL7Path`](../interfaces/HL7Path.md)

The parsed path.

## Throws

`Error` (`Invalid HL7 path "..."`) for a path that is not valid.

## Example

```ts
parseHL7Path('/PATIENT_RESULT/ORDER_OBSERVATION(1)/OBX(2)-5(1)-3-2');
// { groups: [{ name: 'PATIENT_RESULT', index: 0 }, { name: 'ORDER_OBSERVATION', index: 1 }],
//   segment: 'OBX', segmentIndex: 2, field: 5, repetition: 1, component: 3, subComponent: 2 }
```
