import { notesAbove, type NoteInContext } from "./notes";
import { aliasRoots, roots } from "./roots";
import { scaleTypes, type ScaleType } from "./scale-types";

export interface Scale {
  root: string;
  type: ScaleType;
  /** The scale as it is written, such as C# Dorian. */
  name: string;
}

const scales: readonly Scale[] = roots.flatMap((root) =>
  scaleTypes.map((type) => ({ root, type, name: `${root} ${type.name}` })),
);

/** Every scale that has a page. A root's scales are together, in the picker's order. */
export function listScales(): readonly Scale[] {
  return scales;
}

/** The scale's notes from the root up, each with its interval. */
export function scaleNotes({ root, type }: Scale): NoteInContext[] {
  return notesAbove(root, type.intervals);
}

/** The same scale under its other correct name, such as Db Dorian for C# Dorian, if it has one. */
export function scaleAlias({ root, type }: Scale): Scale | undefined {
  return scales.find((alias) => alias.root === aliasRoots[root] && alias.type === type);
}
