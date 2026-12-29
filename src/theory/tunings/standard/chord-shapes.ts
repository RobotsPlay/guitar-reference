import type { StoredChordShapes } from "../tuning";

/** A string that isn't played. */
const x = null;

const rootLowest = "Low E string muted, so that the root is the lowest note.";
const listedTwice = "Listed twice. Fingers 2-1-3 kept, 3-2-4 dropped.";
const lowTwo = "Low E and A strings muted, so that the root is the lowest note.";

/**
 * Copied from chords-db (https://github.com/tombatossals/chords-db) at commit df06fa7, under the
 * MIT licence in public/third-party-notices.txt, then corrected. Frets count from the nut.
 */
export const chordShapes: readonly StoredChordShapes[] = [
  {
    root: "C",
    type: "major",
    shapes: [
      { frets: [x, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
      { frets: [x, 3, 5, 5, 5, 3], fingers: [0, 1, 2, 3, 4, 1] },
      { frets: [x, x, 5, 5, 5, 8], fingers: [0, 0, 1, 1, 1, 4] },
      { frets: [8, 10, 10, 9, 8, 8], fingers: [1, 3, 4, 2, 1, 1] },
    ],
  },
  {
    root: "C",
    type: "dim7",
    shapes: [
      { frets: [x, x, 1, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 3, 4, 2, 4, 2], fingers: [0, 2, 3, 1, 4, 1] },
      { frets: [8, x, 7, 8, 7, x], fingers: [2, 0, 1, 3, 1, 0] },
      { frets: [x, x, 10, 11, 10, 11], fingers: [0, 0, 1, 3, 1, 4] },
    ],
  },
  {
    root: "D",
    type: "major",
    shapes: [
      { frets: [x, x, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
      { frets: [x, 5, 4, 2, 3, 2], fingers: [0, 4, 3, 1, 2, 1] },
      { frets: [x, 5, 7, 7, 7, 5], fingers: [0, 1, 2, 3, 4, 1] },
      { frets: [10, 12, 12, 11, 10, 10], fingers: [1, 3, 4, 2, 1, 1] },
    ],
  },
  {
    root: "E",
    type: "minor",
    shapes: [
      { frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
      { frets: [0, 2, 2, 4, 5, 3], fingers: [0, 1, 1, 3, 4, 2] },
      { frets: [x, 7, 9, 9, 8, 7], fingers: [0, 1, 3, 4, 2, 1] },
      { frets: [12, 10, 9, 9, x, x], fingers: [4, 3, 1, 2, 0, 0] },
    ],
  },
  {
    root: "F",
    type: "major",
    shapes: [
      { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, x, 3, 2, 1, 1], fingers: [0, 0, 3, 2, 1, 1] },
      { frets: [x, x, 3, 5, 6, 5], fingers: [0, 0, 1, 2, 4, 3] },
      { frets: [x, 8, 7, 5, 6, 5], fingers: [0, 4, 3, 1, 2, 1] },
      { frets: [x, 8, 10, 10, 10, 8], fingers: [0, 1, 2, 3, 4, 1] },
    ],
  },
  {
    root: "F",
    type: "sus2",
    shapes: [
      { frets: [1, 3, 3, x, 1, 3], fingers: [1, 2, 3, 0, 1, 4] },
      { frets: [x, x, 3, 5, 6, 3], fingers: [0, 0, 1, 3, 4, 1], change: lowTwo },
      { frets: [x, 8, 10, 10, 8, 8], fingers: [0, 1, 3, 4, 1, 1], change: rootLowest },
      { frets: [13, 10, 10, 12, 13, x], fingers: [3, 1, 1, 2, 4, 0] },
    ],
  },
  {
    root: "G",
    type: "major",
    shapes: [
      { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], change: listedTwice },
      { frets: [3, 5, 5, 4, 3, 3], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, x, 5, 7, 8, 7], fingers: [0, 0, 1, 2, 4, 3] },
      { frets: [x, 10, 9, 7, 8, 7], fingers: [0, 4, 3, 1, 2, 1], change: rootLowest },
    ],
  },
  {
    root: "A",
    type: "minor",
    shapes: [
      { frets: [x, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
      { frets: [x, 0, 2, 5, 5, 5], fingers: [0, 0, 1, 4, 4, 4] },
      { frets: [5, 7, 7, 5, 5, 5], fingers: [1, 3, 4, 1, 1, 1] },
      { frets: [x, 0, 7, 9, 10, 8], fingers: [0, 0, 1, 3, 4, 2] },
    ],
  },
];
