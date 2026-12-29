import type { UsualShape } from "../tuning";

/** A string that isn't played. */
const x = null;

/**
 * Usual shapes picked by hand, because most players would reach for another shape than the
 * root-lowest one nearest the nut.
 */
export const usualShapes: readonly UsualShape[] = [
  { root: "C#", type: "major", frets: [x, 4, 6, 6, 6, 4] },
  { root: "Eb", type: "major", frets: [x, 6, 8, 8, 8, 6] },
  { root: "Ab", type: "major", frets: [4, 6, 6, 5, 4, 4] },
  { root: "C", type: "minor", frets: [x, 3, 5, 5, 4, 3] },
  { root: "C#", type: "minor", frets: [x, 4, 6, 6, 5, 4] },
  { root: "Eb", type: "minor", frets: [x, 6, 8, 8, 7, 6] },
  { root: "G", type: "minor", frets: [3, 5, 5, 3, 3, 3] },
  { root: "Eb", type: "5", frets: [x, 6, 8, 8, x, x] },
  { root: "C", type: "sus2", frets: [x, 3, 5, 5, 3, 3] },
  { root: "Eb", type: "sus2", frets: [x, 6, 8, 8, 6, 6] },
  { root: "F", type: "sus2", frets: [x, x, 3, 5, 6, 3] },
  { root: "F#", type: "sus2", frets: [x, x, 4, 6, 7, 4] },
  { root: "Ab", type: "sus2", frets: [x, x, 6, 8, 9, 6] },
  { root: "C#", type: "sus4", frets: [x, 4, 6, 6, 7, 4] },
  { root: "Eb", type: "sus4", frets: [x, 6, 8, 8, 9, 6] },
  { root: "C", type: "dim", frets: [x, 3, 4, 5, 4, x] },
  { root: "C#", type: "dim", frets: [x, 4, 5, 6, 5, x] },
  { root: "B", type: "dim", frets: [x, 2, 3, 4, 3, x] },
  { root: "Eb", type: "7", frets: [x, 6, 8, 6, 8, 6] },
  { root: "C#", type: "maj7", frets: [x, 4, 6, 5, 6, 4] },
  { root: "Eb", type: "maj7", frets: [x, 6, 8, 7, 8, 6] },
  { root: "C", type: "m7", frets: [x, 3, 5, 3, 4, 3] },
  { root: "Eb", type: "m7", frets: [x, 6, 8, 6, 7, 6] },
  { root: "E", type: "m7", frets: [0, 2, 0, 0, 0, 0] },
  { root: "F", type: "m7", frets: [1, 3, 1, 1, 1, 1] },
  { root: "F#", type: "m7", frets: [2, 4, 2, 2, 2, 2] },
  { root: "G", type: "m7", frets: [3, 5, 3, 3, 3, 3] },
  { root: "Ab", type: "m7", frets: [4, 6, 4, 4, 4, 4] },
  { root: "C", type: "7sus4", frets: [x, 3, 5, 3, 6, 3] },
  { root: "C#", type: "7sus4", frets: [x, 4, 6, 4, 7, 4] },
  { root: "Eb", type: "7sus4", frets: [x, 6, 8, 6, 9, 6] },
  { root: "G", type: "m7b5", frets: [3, x, 3, 3, 2, x] },
  { root: "A", type: "9", frets: [x, 0, 2, 4, 2, 3] },
  { root: "F#", type: "m9", frets: [2, 4, 2, 2, 2, 4] },
  { root: "G", type: "m9", frets: [3, 5, 3, 3, 3, 5] },
  { root: "Ab", type: "m9", frets: [4, 6, 4, 4, 4, 6] },
  { root: "C#", type: "7#9", frets: [x, 4, 3, 4, 5, x] },
  { root: "Eb", type: "7#9", frets: [x, 6, 5, 6, 7, x] },
  { root: "E", type: "7#9", frets: [x, 7, 6, 7, 8, x] },
];
