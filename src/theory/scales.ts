import { noteAbove } from "./intervals";
import { mentionKey, type Key } from "./keys";
import { mention, type Mention } from "./mention";
import { notesAbove, type NoteInContext } from "./notes";
import { aliasRoots, roots } from "./roots";
import { scaleTypes, type ScaleType } from "./scale-types";

export interface Scale {
  root: string;
  type: ScaleType;
  /** The scale as it is written, such as C# Dorian. */
  name: string;
}

function newScale(root: string, type: ScaleType): Scale {
  return { root, type, name: `${root} ${type.name}` };
}

const scales: readonly Scale[] = roots.flatMap((root) =>
  scaleTypes.map((type) => newScale(root, type)),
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

export function mentionScale(root: string, type: ScaleType): Mention<Scale> {
  return mention(
    newScale(root, type),
    scales.filter((scale) => scale.type === type),
  );
}

export interface ScaleKey {
  key: Mention<Key>;
  /** True for a mode, whose key is on another root. Other scales use the key on their own. */
  sharesNotes: boolean;
}

/** The key a scale belongs to: a mode's parent key, or the key on the scale's own root. */
export function scaleKey({ root, type }: Scale): ScaleKey {
  return {
    key: mentionKey(noteAbove(root, type.key.root), type.key.mode),
    sharesNotes: isMode(type),
  };
}

/** Whether the type is a mode of a major key. Major itself isn't counted as one. */
export function isMode(type: ScaleType): boolean {
  return type.key.root !== "1";
}
