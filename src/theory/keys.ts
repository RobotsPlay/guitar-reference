import type { Interval } from "./intervals";
import { mention, type Mention } from "./mention";
import { notesAbove } from "./notes";
import { aliasRoots } from "./roots";

export type KeyType = "major" | "minor";

export interface Key {
  root: string;
  type: KeyType;
  /** The key as it is written, such as C# minor. */
  name: string;
}

/** Roots whose key has seven or fewer sharps or flats. */
const keyRoots: Record<KeyType, readonly string[]> = {
  major: ["C", "C#", "Db", "D", "Eb", "E", "F", "F#", "Gb", "G", "Ab", "A", "Bb", "B", "Cb"],
  minor: ["C", "C#", "D", "D#", "Eb", "E", "F", "F#", "G", "G#", "Ab", "A", "A#", "Bb", "B"],
};

const keyIntervals: Record<KeyType, readonly Interval[]> = {
  major: ["1", "2", "3", "4", "5", "6", "7"],
  minor: ["1", "2", "b3", "4", "5", "b6", "b7"],
};

function newKey(root: string, type: KeyType): Key {
  return { root, type, name: `${root} ${type}` };
}

const keyTypes = ["major", "minor"] as const;

const keys: readonly Key[] = keyTypes.flatMap((type) =>
  keyRoots[type].map((root) => newKey(root, type)),
);

/** Every key that has a page, majors first. */
export function listKeys(): readonly Key[] {
  return keys;
}

/** The key's seven notes from the root up. A key that has a page never has double sharps or flats. */
export function keyNotes({ root, type }: Key): string[] {
  return notesAbove(root, keyIntervals[type]).map(({ note }) => note);
}

/** The same key under its other correct name, such as Gb major for F# major, if it has one. */
export function keyAlias({ root, type }: Key): Key | undefined {
  return keys.find((alias) => alias.root === aliasRoots[root] && alias.type === type);
}

export function mentionKey(root: string, type: KeyType): Mention<Key> {
  return mention(
    newKey(root, type),
    keys.filter((key) => key.type === type),
  );
}

/** Every other key name with one sharp or flat, such as G# major, and the usual name for each. */
export function keysWithoutPages(): Required<Mention<Key>>[] {
  return keyTypes.flatMap((type) =>
    [..."CDEFGAB"]
      .flatMap((letter) => [`${letter}#`, `${letter}b`])
      .map((root) => mentionKey(root, type))
      .flatMap(({ item, usual }) => (usual ? [{ item, usual }] : [])),
  );
}
