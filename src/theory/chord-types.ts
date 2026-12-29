import type { Interval } from "./intervals";

interface ChordTypeDetails {
  /** How the type is written after a root, such as the `m7` in Am7. */
  symbol: string;
  /** The type's full name, such as "Minor 7th". */
  name: string;
  /** How the type is written in a page address. */
  addressPart: string;
  intervals: readonly Interval[];
}

interface WordSymbol {
  /** True when the symbol is a word of its own, as in "C major". */
  symbolIsWord: true;
  /** The brief form of that word, such as the `m` in Am for A minor. */
  shortSymbol: string;
}

export type ChordType = ChordTypeDetails & (WordSymbol | { symbolIsWord: false });

/** Every chord type, in the order the picker shows them. */
export const chordTypes = [
  {
    symbol: "major",
    symbolIsWord: true,
    shortSymbol: "",
    name: "Major",
    addressPart: "major",
    intervals: ["1", "3", "5"],
  },
  {
    symbol: "minor",
    symbolIsWord: true,
    shortSymbol: "m",
    name: "Minor",
    addressPart: "minor",
    intervals: ["1", "b3", "5"],
  },
  {
    symbol: "5",
    symbolIsWord: false,
    name: "Power chord",
    addressPart: "5",
    intervals: ["1", "5"],
  },
  {
    symbol: "sus2",
    symbolIsWord: false,
    name: "Suspended 2nd",
    addressPart: "sus2",
    intervals: ["1", "2", "5"],
  },
  {
    symbol: "sus4",
    symbolIsWord: false,
    name: "Suspended 4th",
    addressPart: "sus4",
    intervals: ["1", "4", "5"],
  },
  {
    symbol: "dim",
    symbolIsWord: false,
    name: "Diminished",
    addressPart: "dim",
    intervals: ["1", "b3", "b5"],
  },
  {
    symbol: "aug",
    symbolIsWord: false,
    name: "Augmented",
    addressPart: "aug",
    intervals: ["1", "3", "#5"],
  },
  {
    symbol: "7",
    symbolIsWord: false,
    name: "Dominant 7th",
    addressPart: "7",
    intervals: ["1", "3", "5", "b7"],
  },
  {
    symbol: "maj7",
    symbolIsWord: false,
    name: "Major 7th",
    addressPart: "maj7",
    intervals: ["1", "3", "5", "7"],
  },
  {
    symbol: "m7",
    symbolIsWord: false,
    name: "Minor 7th",
    addressPart: "m7",
    intervals: ["1", "b3", "5", "b7"],
  },
  {
    symbol: "7sus4",
    symbolIsWord: false,
    name: "7th suspended 4th",
    addressPart: "7sus4",
    intervals: ["1", "4", "5", "b7"],
  },
  {
    symbol: "m7b5",
    symbolIsWord: false,
    name: "Half-diminished",
    addressPart: "m7-flat-5",
    intervals: ["1", "b3", "b5", "b7"],
  },
  {
    symbol: "dim7",
    symbolIsWord: false,
    name: "Diminished 7th",
    addressPart: "dim7",
    intervals: ["1", "b3", "b5", "bb7"],
  },
  {
    symbol: "6",
    symbolIsWord: false,
    name: "6th",
    addressPart: "6",
    intervals: ["1", "3", "5", "6"],
  },
  {
    symbol: "m6",
    symbolIsWord: false,
    name: "Minor 6th",
    addressPart: "m6",
    intervals: ["1", "b3", "5", "6"],
  },
  {
    symbol: "add9",
    symbolIsWord: false,
    name: "Added 9th",
    addressPart: "add9",
    intervals: ["1", "3", "5", "9"],
  },
  {
    symbol: "9",
    symbolIsWord: false,
    name: "Dominant 9th",
    addressPart: "9",
    intervals: ["1", "3", "5", "b7", "9"],
  },
  {
    symbol: "maj9",
    symbolIsWord: false,
    name: "Major 9th",
    addressPart: "maj9",
    intervals: ["1", "3", "5", "7", "9"],
  },
  {
    symbol: "m9",
    symbolIsWord: false,
    name: "Minor 9th",
    addressPart: "m9",
    intervals: ["1", "b3", "5", "b7", "9"],
  },
  {
    symbol: "7#9",
    symbolIsWord: false,
    name: "7th sharp 9",
    addressPart: "7-sharp-9",
    intervals: ["1", "3", "5", "b7", "#9"],
  },
] as const satisfies readonly ChordType[];

export type ChordTypeSymbol = (typeof chordTypes)[number]["symbol"];
