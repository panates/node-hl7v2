/**
 * TypeDoc plugin: lists the per-version interfaces of hl7v2-dictionary
 * (`src/versioned-objects.ts`, `src/versioned-messages.ts`) by name and
 * description only.
 *
 * Their members are every segment, data type and message of every version.
 * Rendered in full, `HL7VersionMessages` alone was a 26 MB page, the reference
 * took 20 minutes to build, and their members name thousands of interfaces
 * the package does not export. The members are generated from the
 * dictionaries; the package documentation describes what they hold.
 */
import { Converter, ReflectionKind } from 'typedoc';

const GENERATED = /[\\/]versioned-(objects|messages)\.ts$/;

/**
 * Removes the members and index signatures of the interfaces declared in the
 * generated per-version files.
 *
 * @param {import('typedoc').ProjectReflection} project - The project
 */
const trimGenerated = project => {
  const interfaces = project
    .getReflectionsByKind(ReflectionKind.Interface)
    .filter(r =>
      GENERATED.test(project.getSymbolIdFromReflection(r)?.fileName ?? ''),
    );
  /* removeReflection, not clearing the lists: it also drops their symbol IDs */
  for (const r of interfaces) {
    for (const child of [...(r.children ?? []), ...(r.indexSignatures ?? [])])
      project.removeReflection(child);
  }
};

/** @param {import('typedoc').Application} app - The TypeDoc application */
export function load(app) {
  // First in the resolve step, before the groups are built
  app.converter.on(
    Converter.EVENT_RESOLVE_BEGIN,
    context => trimGenerated(context.project),
    1000,
  );
}
