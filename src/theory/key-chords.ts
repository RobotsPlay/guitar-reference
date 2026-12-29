import type { ChordTypeSymbol } from "./chord-types";
import { mentionChord, type Chord } from "./chords";
import { noteAbove, type Interval } from "./intervals";
import type { Key, KeyType } from "./keys";
import type { Mention } from "./mention";

export interface KeyChord {
  /** The chord's place in the key, such as vi. Capitals are chords with a major third. */
  numeral: string;
  chord: Mention<Chord>;
}

export interface KeyChords {
  triads: KeyChord[];
  sevenths: KeyChord[];
  /** The chords a minor key borrows by raising its seventh. Major keys have none. */
  fromHarmonicMinor: KeyChord[];
}

type ChordInAnyKey = [numeral: string, root: Interval, type: ChordTypeSymbol];

const chordsInAnyKey: Record<KeyType, Record<keyof KeyChords, readonly ChordInAnyKey[]>> = {
  major: {
    triads: [
      ["I", "1", "major"],
      ["ii", "2", "minor"],
      ["iii", "3", "minor"],
      ["IV", "4", "major"],
      ["V", "5", "major"],
      ["vi", "6", "minor"],
      ["vii°", "7", "dim"],
    ],
    sevenths: [
      ["Imaj7", "1", "maj7"],
      ["ii7", "2", "m7"],
      ["iii7", "3", "m7"],
      ["IVmaj7", "4", "maj7"],
      ["V7", "5", "7"],
      ["vi7", "6", "m7"],
      ["viiø7", "7", "m7b5"],
    ],
    fromHarmonicMinor: [],
  },
  minor: {
    triads: [
      ["i", "1", "minor"],
      ["ii°", "2", "dim"],
      ["III", "b3", "major"],
      ["iv", "4", "minor"],
      ["v", "5", "minor"],
      ["VI", "b6", "major"],
      ["VII", "b7", "major"],
    ],
    sevenths: [
      ["i7", "1", "m7"],
      ["iiø7", "2", "m7b5"],
      ["IIImaj7", "b3", "maj7"],
      ["iv7", "4", "m7"],
      ["v7", "5", "m7"],
      ["VImaj7", "b6", "maj7"],
      ["VII7", "b7", "7"],
    ],
    fromHarmonicMinor: [
      ["V", "5", "major"],
      ["V7", "5", "7"],
      ["vii°", "7", "dim"],
      ["vii°7", "7", "dim7"],
    ],
  },
};

/** The key's chords in order, each named to suit the key. */
export function keyChords({ root, type: keyType }: Key): KeyChords {
  const inThisKey = ([numeral, interval, type]: ChordInAnyKey): KeyChord => ({
    numeral,
    chord: mentionChord(noteAbove(root, interval), type),
  });
  const { triads, sevenths, fromHarmonicMinor } = chordsInAnyKey[keyType];

  return {
    triads: triads.map(inThisKey),
    sevenths: sevenths.map(inThisKey),
    fromHarmonicMinor: fromHarmonicMinor.map(inThisKey),
  };
}
