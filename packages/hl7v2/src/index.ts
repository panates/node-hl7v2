/**
 * Parses, builds, validates and serializes HL7 v2 messages, versions 2.1 to
 * 2.9.
 *
 * - {@link HL7Message} is a message: its segments, its delimiters and the
 *   dictionary of its version. Read one with {@link HL7Message.parse}, write
 *   one with {@link HL7Message.toHL7String}.
 * - A message holds segments ({@link HL7Segment}), a segment fields
 *   ({@link HL7Field}), a field repetitions ({@link HL7Repetition}), a
 *   repetition components ({@link Hl7Component}) and a component
 *   sub-components ({@link Hl7SubComponent}). Positions start at 1.
 * - {@link HL7MessageNode} is the message read as its structure: segments in
 *   their groups.
 * - Paths such as `PID-5.1` read and write values: {@link getPathValue},
 *   {@link setPathValue}.
 * - Segments and messages convert to and from plain objects:
 *   {@link segmentToObject}, {@link assignSegment}.
 * - {@link validateMessage} checks a message against its dictionary.
 * - {@link HL7Batch} and {@link HL7BatchFile} hold batches (`BHS`, `FHS`).
 * - {@link hl7Escape} and {@link hl7UnEscape} handle escape sequences;
 *   {@link resolveHL7Encoding} and {@link encodeHL7String} handle character
 *   sets.
 * - `HL7Error` carries an HL7 error code and the position of the error.
 *
 * The parse and serialize options of each level extend those of the level
 * below it, so the options of a message apply down to its sub-components.
 *
 * Everything `hl7v2-dictionary` exports is exported here too: the
 * dictionaries, `HL7Version`, the date and number conversions, the field
 * enums (`PIDSegment`) and the object types (`PIDObject`).
 *
 * Guides: {@link https://github.com/panates/node-hl7v2/blob/main/docs/getting-started.md | Getting started},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/messages.md | Messages}, {@link https://github.com/panates/node-hl7v2/blob/main/docs/paths.md | Paths},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/objects.md | Objects}, {@link https://github.com/panates/node-hl7v2/blob/main/docs/validation.md | Validation},
 * {@link https://github.com/panates/node-hl7v2/blob/main/docs/encoding.md | Encoding}, {@link https://github.com/panates/node-hl7v2/blob/main/docs/typescript.md | TypeScript}.
 *
 * @packageDocumentation
 */
export * from './constants.js';
export * from './hl7-batch.js';
export * from './hl7-component.js';
export * from './hl7-error.js';
export * from './hl7-field.js';
export * from './hl7-message.js';
export * from './hl7-message-node.js';
export * from './hl7-object.js';
export * from './hl7-path.js';
export * from './hl7-repetition.js';
export * from './hl7-segment.js';
export * from './hl7-sub-component.js';
export * from './hl7-validator.js';
export * from './utils/hl7-charset.js';
export * from './utils/hl7-escape.js';
export * from 'hl7v2-dictionary';
