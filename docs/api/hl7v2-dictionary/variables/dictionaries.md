[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / dictionaries

# dictionaries

```ts
const dictionaries: Record<HL7Version, HL7Dictionary>;
```

Each version's dictionary, keyed by version string (`'2.1'` to `'2.9'`). A
version is built the first time its key is read; the other versions cost
nothing until then. The `hl7v2` package reads its definitions from this
object, using `findNearestHL7Version()` to pick the key for a message's
version.

- Every version is complete, as HL7's own v2 XML schemas define it. A field
  the version withdrew is absent; the fields after it keep their numbers.
- A definition identical in several versions is one object, shared by all of
  them and frozen. Assigning to it throws in strict mode code. Change a
  dictionary through `HL7Dictionary.extend()` or its `overwrite*()` methods,
  which copy what they change.
- Assigning a key replaces that version's dictionary for every message
  parsed afterwards.

To use a different dictionary for some messages only, pass a map to
`hl7v2` instead: `HL7Message.parse(text, { dictionaries: { '2.5': site } })`
or `new HL7Message(version, { '2.5': site })`.

## Example

```ts
const dict = dictionaries[HL7Version.v2_5];
dict.segments.PID.fields[5];
// { type: 'XPN', desc: 'Patient Name', opt: 'R', rep: 'infinite', len: 250, item: 108 }

// A site's own 2.5: every 2.5 message parsed from now on uses it
dictionaries[HL7Version.v2_5] = dict.extend({
  tables: { 1: { values: { X: 'Non-binary' } } },
});
```
