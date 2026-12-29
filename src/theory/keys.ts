import type { Interval } from "./intervals";
import { mention, type Mention } from "./mention";
import { notesAbove } from "./notes";
import { aliasRoots } from "./roots";

export type KeyMode = "major" | "minor";

export interface Key {
  root: string;
  mode: KeyMode;
  /** The key as it is written, such as C# minor. */
  name: string;
}

/** Roots whose key has seven or fewer sharps or flats. */
const keyRoots: Record<KeyMode, readonly string[]> = {
  major: ["C", "C#", "Db", "D", "Eb", "E", "F", "F#", "Gb", "G", "Ab", "A", "Bb", "B", "Cb"],
  minor: ["C", "C#", "D", "D#", "Eb", "E", "F", "F#", "G", "G#", "Ab", "A", "A#", "Bb", "B"],
};

const keyIntervals: Record<KeyMode, readonly Interval[]> = {
  major: ["1", "2", "3", "4", "5", "6", "7"],
  minor: ["1", "2", "b3", "4", "5", "b6", "b7"],
};

function newKey(root: string, mode: KeyMode): Key {
  return { root, mode, name: `${root} ${mode}` };
}

const modes = ["major", "minor"] as const;

const keys: readonly Key[] = modes.flatMap((mode) =>
  keyRoots[mode].map((root) => newKey(root, mode)),
);

/** Every key that has a page, majors first. */
export function listKeys(): readonly Key[] {
  return keys;
}

/** The key's seven notes from the root up. A key that has a page never has double sharps or flats. */
export function keyNotes({ root, mode }: Key): string[] {
  return notesAbove(root, keyIntervals[mode]).map(({ note }) => note);
}

/** The same key under its other correct name, such as Gb major for F# major, if it has one. */
export function keyAlias({ root, mode }: Key): Key | undefined {
  return keys.find((alias) => alias.root === aliasRoots[root] && alias.mode === mode);
}

export function mentionKey(root: string, mode: KeyMode): Mention<Key> {
  return mention(
    newKey(root, mode),
    keys.filter((key) => key.mode === mode),
  );
}

/** Every other key name with one sharp or flat, such as G# major, and the usual name for each. */
export function keysWithoutPages(): Required<Mention<Key>>[] {
  return modes.flatMap((mode) =>
    [..."CDEFGAB"]
      .flatMap((letter) => [`${letter}#`, `${letter}b`])
      .map((root) => mentionKey(root, mode))
      .flatMap(({ item, usual }) => (usual ? [{ item, usual }] : [])),
  );
}
