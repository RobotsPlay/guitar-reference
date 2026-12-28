import { chordTypes, type ChordType, type ChordTypeSymbol } from "./chord-types";
import { noteAbove, simpleName, type Interval } from "./intervals";

export interface Chord {
  root: string;
  type: ChordType;
  /** The chord as it is written, such as C#m7 or C major. */
  name: string;
}

export interface ChordNote {
  note: string;
  /** The everyday name of a double sharp or flat, such as A for Bbb. Other notes have none. */
  simpleNote?: string;
  interval: Interval;
}

/** Roots with a page for every chord type. */
const roots = [
  "C",
  "C#",
  "Db",
  "D",
  "D#",
  "Eb",
  "E",
  "F",
  "F#",
  "Gb",
  "G",
  "G#",
  "Ab",
  "A",
  "A#",
  "Bb",
  "B",
];

/** Roots with only the chords that key pages need. */
const extraChords: { root: string; types: ChordTypeSymbol[] }[] = [
  { root: "Cb", types: ["major", "maj7"] },
  { root: "E#", types: ["dim", "m7b5", "dim7"] },
  { root: "B#", types: ["dim", "m7b5", "dim7"] },
];

/** E# and B# point to F and C, but not the reverse: few players look for those names. */
const aliasRoots: Record<string, string> = {
  "C#": "Db",
  Db: "C#",
  "D#": "Eb",
  Eb: "D#",
  "F#": "Gb",
  Gb: "F#",
  "G#": "Ab",
  Ab: "G#",
  "A#": "Bb",
  Bb: "A#",
  B: "Cb",
  Cb: "B",
  "E#": "F",
  "B#": "C",
};

function chord(root: string, type: ChordType): Chord {
  return { root, type, name: `${root}${type.symbolIsWord ? " " : ""}${type.symbol}` };
}

const chords: readonly Chord[] = [
  ...roots.flatMap((root) => chordTypes.map((type) => chord(root, type))),
  ...extraChords.flatMap(({ root, types }) =>
    chordTypes.filter(({ symbol }) => types.includes(symbol)).map((type) => chord(root, type)),
  ),
];

/** Every chord that has a page. A root's chords are together, in the picker's order. */
export function listChords(): readonly Chord[] {
  return chords;
}

/** The chord's notes from the root up, each with its interval. */
export function chordNotes({ root, type }: Chord): ChordNote[] {
  return type.intervals.map((interval) => {
    const note = noteAbove(root, interval);
    return { note, simpleNote: simpleName(note), interval };
  });
}

/** The same chord under its other correct name, such as Dbm7 for C#m7, if that has a page. */
export function chordAlias({ root, type }: Chord): Chord | undefined {
  return chords.find((alias) => alias.root === aliasRoots[root] && alias.type === type);
}
