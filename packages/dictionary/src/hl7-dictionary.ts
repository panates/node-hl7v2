import { clone, merge } from '@jsopen/objects';
import type { DeeperPartial } from 'ts-gems';
import type {
  HL7DataTypeDefinition,
  HL7MessageDefinition,
  HL7SegmentDefinition,
  HL7TableDefinition,
} from './types.js';
import { HL7Version } from './version.enum.js';

/**
 * The definitions of one HL7 version: segments, data types, message
 * structures and tables. The dictionaries in `dictionaries` and those
 * `buildDictionary()` returns are instances of it.
 *
 * Definitions from the generated data are frozen and may be shared with other
 * versions. Change a dictionary through `extend()`, `overwriteSegments()`,
 * `overwriteTypes()` or `overwriteTables()`, which copy what they change.
 */
export class HL7Dictionary {
  /** The HL7 version the dictionary represents */
  version: HL7Version;
  /** Segment definitions by segment ID (`PID`, `OBX`) */
  segments: Record<string, HL7SegmentDefinition>;
  /** Data type definitions by name (`XPN`, `CWE`, `ST`) */
  types: Record<string, HL7DataTypeDefinition>;
  /**
   * Message structure definitions, by structure (`ADT_A01`) and by trigger
   * event (`ADT_A04`). An event is the very definition object of the structure
   * the standard assigns it: `messages.ADT_A04 === messages.ADT_A01`.
   */
  messages: Record<string, HL7MessageDefinition>;
  /** HL7 tables by number (1 is Administrative Sex). One set serves every version. */
  tables: Record<number, HL7TableDefinition>;

  /**
   * Creates a dictionary from the given records, taken as they are (no copy).
   *
   * @param args - `version` defaults to `'2.1'`; every record defaults to an
   *   empty object.
   */
  constructor(args: {
    version?: HL7Version;
    segments?: Record<string, HL7SegmentDefinition>;
    types?: Record<string, HL7DataTypeDefinition>;
    messages?: Record<string, HL7MessageDefinition>;
    tables?: Record<number, HL7TableDefinition>;
  }) {
    this.version = args.version || HL7Version.v2_1;
    this.segments = args.segments || {};
    this.types = args.types || {};
    this.messages = args.messages || {};
    this.tables = args.tables || {};
  }

  /**
   * The text of a code in a table. A user-defined table (an `IS` field's, such
   * as 0010) carries no values the standard gives.
   *
   * @param table - The table number (1 is Administrative Sex)
   * @param code - The code to look up
   * @returns The code's text; `undefined` when the table or the code is not
   *   defined
   *
   * @example
   * ```ts
   * dict.tableValue(1, 'F'); // 'Female'
   * dict.tableValue(10, 'X'); // undefined
   * ```
   */
  tableValue(table: number, code: string): string | undefined {
    return this.tables[table]?.values[code];
  }

  /**
   * Deep-merges table definitions over this dictionary's, in place: a
   * user-defined table's local codes, or codes a site adds. Each table changed
   * is copied first, so a table shared with other dictionaries is not changed.
   *
   * @param tableDefs - Table definitions by number; every property is optional
   *
   * @example
   * ```ts
   * dict.overwriteTables({ 1: { values: { X: 'Non-binary' } } });
   * dict.tableValue(1, 'X'); // 'Non-binary'
   * ```
   */
  overwriteTables(
    tableDefs: Record<number, DeeperPartial<HL7TableDefinition>>,
  ): void {
    overwrite(this.tables as any, tableDefs);
  }

  /**
   * Creates a new dictionary with this one's definitions and the given ones
   * merged over them. This dictionary is not changed.
   *
   * The given segments, types and tables are deep-merged over the existing
   * definitions of the same name, or added; the given messages replace or add
   * whole message definitions. Only the definitions named in `args` are
   * copied: every other definition is shared, unchanged, with this dictionary.
   *
   * @param args - The definitions to merge. `version` defaults to this
   *   dictionary's version.
   * @returns The new dictionary
   *
   * @example
   * ```ts
   * const custom = dictionaries[HL7Version.v2_5].extend({
   *   segments: { PID: { fields: { 1: { desc: 'Overridden Description' } } } },
   *   tables: { 1: { values: { X: 'Non-binary' } } },
   * });
   * custom.tableValue(1, 'X'); // 'Non-binary'
   * dictionaries['2.5'].tableValue(1, 'X'); // undefined
   * ```
   */
  extend(args: {
    version?: HL7Version;
    segments?: Record<string, DeeperPartial<HL7SegmentDefinition>>;
    types?: Record<string, DeeperPartial<HL7DataTypeDefinition>>;
    messages?: Record<string, HL7MessageDefinition>;
    tables?: Record<number, DeeperPartial<HL7TableDefinition>>;
  }): HL7Dictionary {
    const dict = new HL7Dictionary({
      version: args.version || this.version,
      segments: { ...this.segments },
      types: { ...this.types },
      messages: { ...this.messages, ...args.messages },
      tables: { ...this.tables },
    });
    if (args.tables) dict.overwriteTables(args.tables);
    if (args.segments) dict.overwriteSegments(args.segments);
    if (args.types) dict.overwriteTypes(args.types);
    return dict;
  }

  /**
   * Deep-merges the given definitions over this dictionary's segments, in
   * place. Each named segment is copied first and the copy replaces it in this
   * dictionary alone, so a definition shared with other versions is not
   * changed. A segment not defined yet is added.
   *
   * @param segmentsDefs - Segment definitions by segment ID; every property is
   *   optional
   *
   * @example
   * ```ts
   * const dict = buildDictionary(HL7Version.v2_5);
   * dict.overwriteSegments({
   *   PID: { fields: { 1: { desc: 'New Description' } } },
   * });
   * ```
   */
  overwriteSegments(
    segmentsDefs: Record<string, DeeperPartial<HL7SegmentDefinition>>,
  ): void {
    overwrite(this.segments, segmentsDefs);
  }

  /**
   * Deep-merges the given definitions over this dictionary's data types, in
   * place, copying each one it changes as `overwriteSegments()` does. A type
   * not defined yet is added.
   *
   * @param typeDefs - Data type definitions by name; every property is
   *   optional
   *
   * @example
   * ```ts
   * dict.overwriteTypes({ ST: { desc: 'String Data Type' } });
   * ```
   */
  overwriteTypes(
    typeDefs: Record<string, DeeperPartial<HL7DataTypeDefinition>>,
  ): void {
    overwrite(this.types, typeDefs);
  }
}

/*
 * Copy-on-write: a definition may be shared, frozen, by several versions, so
 * the merge goes into a copy that then replaces it in this dictionary alone.
 */
function overwrite(target: Record<string, any>, defs: Record<string, any>) {
  for (const [name, def] of Object.entries(defs)) {
    const copy = target[name] ? clone(target[name], { deep: 'full' }) : {};
    target[name] = merge(copy, def, { deep: 'full' });
  }
}
