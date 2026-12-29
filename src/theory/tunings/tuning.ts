import type { ChordTypeSymbol } from "../chord-types";

/** One entry per string, lowest string first. */
export type PerString<T> = readonly [T, T, T, T, T, T];

export type Finger = 1 | 2 | 3 | 4;

export interface StoredShape {
  /** The fret on each string: 0 is open, null isn't played. */
  frets: PerString<number | null>;
  /** The finger on each string, or 0 for none. */
  fingers: PerString<Finger | 0>;
  /** What was changed by hand from the source, and why. */
  change?: string;
}

export interface StoredChordShapes {
  /** Any name for the root: shapes are stored once per sound. */
  root: string;
  type: ChordTypeSymbol;
  /** Where two shapes tie for usual, the first one listed wins. */
  shapes: readonly StoredShape[];
}

export interface Tuning {
  name: string;
  /** Open-string notes with their octave, lowest string first. */
  openStrings: PerString<string>;
  chordShapes?: readonly StoredChordShapes[];
}
