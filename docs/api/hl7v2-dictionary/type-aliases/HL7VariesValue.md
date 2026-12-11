[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / HL7VariesValue

# HL7VariesValue

```ts
type HL7VariesValue = 
  | string
  | {
[component: string]: 
  | string
  | {
[subComponent: string]: string | null | undefined;
}
  | null
  | undefined;
};
```

A VARIES value (OBX-5, QPD-3 ...): text when it is one value; with
components, an object keyed by the names of the data type it holds - an
OBX-5's by the one OBX-2 gives - or by position where that is not known.
A component with sub-components is an object the same way.
