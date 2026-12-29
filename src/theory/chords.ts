import { chordTypes, type ChordType, type ChordTypeSymbol } from "./chord-types";
import { mention, type Mention } from "./mention";
import { notesAbove, type NoteInContext } from "./notes";
import { aliasRoots, roots } from "./roots";

export interface Chord {
  root: string;
  type: ChordType;
  /** The chord as it is written, such as C#m7 or C major. */
  name: string;
  /** The brief form used beside a numeral, such as C#m or C. */
  shortName: string;
}

/** Roots with only the chords that key pages need. */
const extraChords: { root: string; types: ChordTypeSymbol[] }[] = [
  { root: "Cb", types: ["major", "maj7"] },
  { root: "E#", types: ["dim", "m7b5", "dim7"] },
  { root: "B#", types: ["dim", "m7b5", "dim7"] },
];

function newChord(root: string, type: ChordType): Chord {
  return {
    root,
    type,
    name: `${root}${type.symbolIsWord ? " " : ""}${type.symbol}`,
    shortName: `${root}${type.symbolIsWord ? type.shortSymbol : type.symbol}`,
  };
}

const chords: readonly Chord[] = [
  ...roots.flatMap((root) => chordTypes.map((type) => newChord(root, type))),
  ...extraChords.flatMap(({ root, types }) =>
    chordTypes.filter(({ symbol }) => types.includes(symbol)).map((type) => newChord(root, type)),
  ),
];

/** Every chord that has a page. A root's chords are together, in the picker's order. */
export function listChords(): readonly Chord[] {
  return chords;
}

/** The chord's notes from the root up, each with its interval. */
export function chordNotes({ root, type }: Chord): NoteInContext[] {
  return notesAbove(root, type.intervals);
}

/** The same chord under its other correct name, such as Dbm7 for C#m7, if that has a page. */
export function chordAlias({ root, type }: Chord): Chord | undefined {
  return chords.find((alias) => alias.root === aliasRoots[root] && alias.type === type);
}

export function mentionChord(root: string, symbol: ChordTypeSymbol): Mention<Chord> {
  const type = chordTypes.find((candidate) => candidate.symbol === symbol)!;
  return mention(
    newChord(root, type),
    chords.filter((chord) => chord.type === type),
  );
}
