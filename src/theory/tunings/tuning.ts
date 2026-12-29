import type { ChordTypeSymbol } from "../chord-types";

/** One entry per string, lowest string first. */
export type PerString<T> = readonly [T, T, T, T, T, T];

export type Finger = 1 | 2 | 3 | 4;

export interface StoredShape {
  /** The fret on each string: 0 is open, null isn't played. */
  frets: PerString<number | null>;
  /** The finger on each string, or 0 for none. */
  fingers: PerString<Finger | 0>;
  /** What was changed from the source or added, and why. */
  change?: string;
}

/** A chord as the data lists it. Anything stored for it goes for every name of the same sound. */
export interface StoredChord {
  /** Any name for the root, such as C# or Db. */
  root: string;
  type: ChordTypeSymbol;
}

export interface StoredChordShapes extends StoredChord {
  /** Where two shapes tie for nearest the nut, the first one listed comes first. */
  shapes: readonly StoredShape[];
}

/** A chord whose usual shape was picked by hand, and the frets of that shape. */
export interface UsualShape extends StoredChord {
  frets: StoredShape["frets"];
}

export interface Tuning {
  name: string;
  /** Open-string notes with their octave, lowest string first. */
  openStrings: PerString<string>;
  chordShapes?: readonly StoredChordShapes[];
  /** Exceptions to the rule that the usual shape is the root-lowest one nearest the nut. */
  usualShapes?: readonly UsualShape[];
}
