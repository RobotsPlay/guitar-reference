import type { StoredChordShapes } from "../tuning";

/** A string that isn't played. */
const x = null;

const mutedE = "Low E string muted, so that the root is the lowest note.";
const mutedA = "A string muted, so that the root is the lowest note.";
const mutedEA = "Low E and A strings muted, so that the root is the lowest note.";
// The open D string is the root and already sounds lowest in these.
const mutedAboveRoot = "A string muted, so that the first string played is the root.";
const mutedD = "D string muted, so that the root is the lowest note.";
const listedTwice = "Listed twice. Fingers 2-1-3 kept, 3-2-4 dropped.";
const addedPower = "Added: chords-db has no three-note power chord with its root on this string.";
const addedAug = "Added: the other shapes for this chord start at the 6th fret or higher.";
const fingersByHand = "Fingers set by hand, to be checked on a guitar.";

/**
 * Copied from chords-db (https://github.com/tombatossals/chords-db) at commit df06fa7, under the
 * MIT licence in public/third-party-notices.txt, then corrected. Frets count from the nut.
 *
 * Left out: 18 shapes with wrong notes or broken finger numbers, 9 without a root, and two m7
 * shapes that repeat a lower one 12 frets up.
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
    type: "minor",
    shapes: [
      { frets: [x, 3, 1, 0, 1, 3], fingers: [0, 3, 2, 0, 1, 4] },
      { frets: [x, 3, 5, 5, 4, 3], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
      { frets: [8, 6, 5, 5, x, x], fingers: [4, 2, 1, 1, 0, 0] },
      { frets: [8, 10, 10, 8, 8, 8], fingers: [1, 3, 4, 1, 1, 1] },
    ],
  },
  {
    root: "C",
    type: "5",
    shapes: [
      { frets: [8, 10, 10, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 3, 5, 5, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 10, 12, 13, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [8, 10, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 3, 5, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "C",
    type: "sus2",
    shapes: [
      { frets: [x, 3, 0, 0, 1, 3], fingers: [0, 3, 0, 0, 1, 4] },
      { frets: [x, 3, 0, 0, 3, 3], fingers: [0, 1, 0, 0, 2, 3] },
      { frets: [x, 3, 5, 5, 3, 3], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [8, x, 0, 7, 8, 8], fingers: [2, 0, 0, 1, 3, 4] },
    ],
  },
  {
    root: "C",
    type: "sus4",
    shapes: [
      { frets: [x, 3, 3, 0, 1, 1], fingers: [0, 3, 4, 0, 1, 1] },
      { frets: [x, 3, 5, 5, 6, 3], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [8, 8, x, 0, 6, 8], fingers: [2, 3, 0, 0, 1, 4] },
      { frets: [8, 10, 10, 10, 8, 8], fingers: [1, 2, 3, 4, 1, 1] },
    ],
  },
  {
    root: "C",
    type: "dim",
    shapes: [
      { frets: [x, 3, 1, x, 1, 2], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 3, 4, 5, 4, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [8, 6, x, 8, 7, x], fingers: [3, 1, 0, 4, 2, 0] },
      { frets: [x, x, 10, 11, x, 11], fingers: [0, 0, 1, 2, 0, 3] },
    ],
  },
  {
    root: "C",
    type: "aug",
    shapes: [
      { frets: [x, 3, 2, 1, 1, x], fingers: [0, 3, 2, 1, 1, 0] },
      { frets: [x, 3, 6, 5, 5, x], fingers: [0, 1, 4, 2, 3, 0] },
      { frets: [8, 7, 6, 5, 5, x], fingers: [4, 3, 2, 1, 1, 0] },
      { frets: [x, x, 10, 9, 9, 8], fingers: [0, 0, 4, 2, 3, 1] },
    ],
  },
  {
    root: "C",
    type: "7",
    shapes: [
      { frets: [x, 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0] },
      { frets: [x, 3, 5, 3, 5, 3], fingers: [0, 1, 3, 1, 4, 1] },
      { frets: [x, x, 5, 5, 5, 6], fingers: [0, 0, 1, 1, 1, 2] },
      { frets: [8, 10, 8, 9, 8, 8], fingers: [1, 3, 1, 2, 1, 1] },
    ],
  },
  {
    root: "C",
    type: "maj7",
    shapes: [
      {
        frets: [x, 3, 2, 0, 0, 0],
        fingers: [0, 3, 2, 0, 0, 0],
        change: `${mutedE} ${fingersByHand}`,
      },
      { frets: [x, 3, 5, 4, 5, 3], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
      { frets: [x, x, 5, 5, 5, 7], fingers: [0, 0, 1, 1, 1, 4] },
      { frets: [x, x, 10, 12, 12, 12], fingers: [0, 0, 1, 3, 3, 3] },
    ],
  },
  {
    root: "C",
    type: "m7",
    shapes: [
      { frets: [8, x, 8, 8, 8, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [x, 3, 1, 3, 4, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [x, 3, 5, 3, 4, 3], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
      { frets: [x, x, 5, 5, 4, 6], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [8, 10, 8, 8, 8, 8], fingers: [1, 3, 1, 1, 1, 1] },
    ],
  },
  {
    root: "C",
    type: "7sus4",
    shapes: [
      { frets: [x, 3, 3, 3, 1, 1], fingers: [0, 2, 3, 4, 1, 1] },
      { frets: [x, 3, 5, 3, 6, 3], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, 5, 5, 6, 6], fingers: [0, 0, 1, 1, 2, 3] },
      { frets: [8, 10, 8, 10, 8, 8], fingers: [1, 3, 1, 4, 1, 1] },
    ],
  },
  {
    root: "C",
    type: "m7b5",
    shapes: [
      { frets: [x, 3, 4, 3, 4, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [x, x, 4, 5, 4, 6], fingers: [0, 0, 1, 2, 1, 4] },
      { frets: [8, 9, 10, 8, 11, 8], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 10, 11, 11, 11], fingers: [0, 0, 1, 3, 3, 3] },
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
    root: "C",
    type: "6",
    shapes: [
      { frets: [x, 3, 2, 2, 1, 0], fingers: [0, 4, 2, 3, 1, 0] },
      { frets: [x, 3, 5, 5, 5, 5], fingers: [0, 1, 3, 3, 3, 4] },
      { frets: [8, x, 7, 9, 8, x], fingers: [2, 0, 1, 4, 3, 0] },
      { frets: [8, x, 10, 9, 10, 8], fingers: [1, 0, 3, 2, 4, 1] },
    ],
  },
  {
    root: "C",
    type: "m6",
    shapes: [
      { frets: [x, 3, 1, 2, 1, 3], fingers: [0, 3, 1, 2, 1, 4] },
      { frets: [x, 3, 5, x, 4, 5], fingers: [0, 1, 3, 0, 2, 4] },
      { frets: [8, x, 7, 8, 8, 8], fingers: [2, 0, 1, 3, 3, 4] },
      { frets: [8, 10, 10, 8, 10, 8], fingers: [1, 2, 3, 1, 4, 1] },
    ],
  },
  {
    root: "C",
    type: "add9",
    shapes: [
      { frets: [x, 3, 2, 0, 3, 0], fingers: [0, 2, 1, 0, 3, 0] },
      { frets: [x, 3, 0, 0, 3, 0], fingers: [0, 1, 0, 0, 3, 0] },
      { frets: [8, 7, 0, 0, 8, 0], fingers: [2, 1, 0, 0, 3, 0] },
      { frets: [x, x, 10, 9, 8, 10], fingers: [0, 0, 3, 2, 1, 4] },
    ],
  },
  {
    root: "C",
    type: "9",
    shapes: [
      { frets: [x, 3, 2, 3, 3, 3], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
      { frets: [8, 7, 8, 7, 8, 8], fingers: [2, 1, 3, 1, 4, 4] },
      { frets: [x, x, 10, 9, 11, 10], fingers: [0, 0, 2, 1, 4, 3] },
    ],
  },
  {
    root: "C",
    type: "maj9",
    shapes: [
      { frets: [x, 3, 0, 0, 0, 0], fingers: [0, 3, 0, 0, 0, 0] },
      { frets: [3, 3, 2, 4, 3, x], fingers: [2, 2, 1, 4, 3, 0] },
      { frets: [0, 5, 5, 5, 5, 7], fingers: [0, 1, 1, 1, 1, 3] },
      { frets: [8, x, 9, 9, 8, 10], fingers: [1, 0, 2, 3, 1, 4] },
    ],
  },
  {
    root: "C",
    type: "m9",
    shapes: [
      { frets: [x, 3, 1, 3, 3, 3], fingers: [0, 2, 1, 3, 4, 4] },
      { frets: [x, 3, 0, 3, 4, 3], fingers: [0, 1, 0, 2, 4, 3] },
      { frets: [x, 6, 8, 7, 8, 8], fingers: [0, 1, 3, 2, 4, 4] },
      { frets: [8, 10, 8, 8, 8, 10], fingers: [1, 3, 1, 1, 1, 4] },
    ],
  },
  {
    root: "C",
    type: "7#9",
    shapes: [
      { frets: [x, 3, 2, 3, 4, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [x, 3, 5, 3, 4, 0], fingers: [0, 1, 3, 1, 2, 0] },
      { frets: [8, 10, 8, 9, 8, 11], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 10, 9, 11, 11], fingers: [0, 0, 2, 1, 3, 4] },
    ],
  },
  {
    root: "C#",
    type: "major",
    shapes: [
      { frets: [x, 4, 3, 1, 2, 1], fingers: [0, 4, 3, 1, 2, 1] },
      { frets: [x, 4, 6, 6, 6, 4], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [9, 8, 6, 6, 6, 9], fingers: [3, 2, 1, 1, 1, 4] },
      { frets: [9, 11, 11, 10, 9, 9], fingers: [1, 3, 4, 2, 1, 1] },
    ],
  },
  {
    root: "C#",
    type: "minor",
    shapes: [
      { frets: [x, 4, 2, 1, 2, x], fingers: [0, 4, 2, 1, 3, 0] },
      { frets: [x, 4, 6, 6, 5, 4], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
      { frets: [9, 7, 6, 6, x, 9], fingers: [3, 2, 1, 1, 0, 4] },
      { frets: [9, 11, 11, 9, 9, 9], fingers: [1, 3, 4, 1, 1, 1] },
    ],
  },
  {
    root: "C#",
    type: "5",
    shapes: [
      { frets: [9, 11, 11, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 4, 6, 6, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 11, 13, 14, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [9, 11, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 4, 6, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "C#",
    type: "sus2",
    shapes: [
      { frets: [x, 4, 6, 6, 4, 4], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [9, 11, 11, x, 9, 11], fingers: [1, 2, 3, 0, 1, 4] },
      { frets: [x, x, 11, 13, 14, 11], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
    ],
  },
  {
    root: "C#",
    type: "sus4",
    shapes: [
      { frets: [x, 4, 4, 1, 2, x], fingers: [0, 3, 4, 1, 2, 0] },
      { frets: [x, 4, 6, 6, 7, 4], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [9, 11, 11, 11, 9, 9], fingers: [1, 2, 3, 4, 1, 1] },
    ],
  },
  {
    root: "C#",
    type: "dim",
    shapes: [
      { frets: [x, 4, 2, x, 2, 3], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 4, 5, 6, 5, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [9, 7, x, 9, 8, x], fingers: [3, 1, 0, 4, 2, 0] },
      { frets: [x, x, 11, 12, x, 12], fingers: [0, 0, 1, 2, 0, 3] },
    ],
  },
  {
    root: "C#",
    type: "aug",
    shapes: [
      {
        frets: [x, 4, 3, 2, 2, x],
        fingers: [0, 3, 2, 1, 1, 0],
        change: `${addedAug} ${fingersByHand}`,
      },
      { frets: [9, 8, 7, 6, 6, x], fingers: [4, 3, 2, 1, 1, 0] },
      { frets: [9, x, 11, 10, 10, 9], fingers: [1, 0, 4, 2, 3, 1] },
    ],
  },
  {
    root: "C#",
    type: "7",
    shapes: [
      { frets: [x, 4, 3, 4, 2, x], fingers: [0, 3, 2, 4, 1, 0] },
      { frets: [x, 4, 6, 4, 6, 4], fingers: [0, 1, 3, 1, 4, 1] },
      { frets: [9, 8, 6, 6, 6, 7], fingers: [4, 3, 1, 1, 1, 2] },
      { frets: [9, 11, 9, 10, 9, 9], fingers: [1, 3, 1, 2, 1, 1] },
    ],
  },
  {
    root: "C#",
    type: "maj7",
    shapes: [
      { frets: [x, 4, 3, 1, 1, 1], fingers: [0, 4, 3, 1, 1, 1] },
      { frets: [x, 4, 6, 5, 6, 4], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
      { frets: [x, x, x, 6, 6, 8], fingers: [0, 0, 0, 1, 1, 3] },
      { frets: [9, x, 10, 10, 9, x], fingers: [1, 0, 3, 4, 2, 0] },
    ],
  },
  {
    root: "C#",
    type: "m7",
    shapes: [
      { frets: [9, x, 9, 9, 9, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [x, 4, 6, 4, 5, 4], fingers: [0, 1, 3, 1, 2, 1] },
      { frets: [x, x, 6, 6, 5, 7], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [9, 11, 9, 9, 9, 9], fingers: [1, 4, 1, 1, 1, 1] },
      { frets: [x, x, 11, 13, 12, 12], fingers: [0, 0, 1, 4, 2, 3] },
    ],
  },
  {
    root: "C#",
    type: "7sus4",
    shapes: [
      { frets: [x, 4, 4, 4, 2, 2], fingers: [0, 2, 3, 4, 1, 1] },
      { frets: [x, 4, 6, 4, 7, 4], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, x, 6, 7, 7], fingers: [0, 0, 0, 1, 2, 3] },
      { frets: [9, 11, 9, 11, 9, 9], fingers: [1, 3, 1, 4, 1, 1] },
    ],
  },
  {
    root: "C#",
    type: "m7b5",
    shapes: [
      { frets: [x, 4, 5, 4, 5, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [x, x, 5, 6, 5, 7], fingers: [0, 0, 1, 2, 1, 4] },
      { frets: [9, x, 9, 9, 8, x], fingers: [2, 0, 3, 4, 1, 0] },
      { frets: [x, x, 11, 12, 12, 12], fingers: [0, 0, 1, 2, 2, 2] },
    ],
  },
  {
    root: "C#",
    type: "dim7",
    shapes: [
      { frets: [x, x, 2, 3, 2, 3], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 4, 5, 3, 5, 3], fingers: [0, 2, 3, 1, 4, 1] },
      { frets: [9, x, 8, 9, 8, x], fingers: [2, 0, 1, 3, 1, 0] },
      { frets: [x, x, 11, 12, 11, 12], fingers: [0, 0, 1, 3, 2, 4] },
    ],
  },
  {
    root: "C#",
    type: "6",
    shapes: [
      { frets: [x, 4, 3, 3, 2, x], fingers: [0, 4, 2, 3, 1, 0] },
      { frets: [x, 4, 6, 6, 6, 6], fingers: [0, 1, 3, 3, 3, 3] },
      { frets: [9, 8, 8, 6, 6, 6], fingers: [4, 2, 3, 1, 1, 1] },
      { frets: [9, x, 11, 10, 11, 9], fingers: [1, 0, 3, 2, 4, 1] },
    ],
  },
  {
    root: "C#",
    type: "m6",
    shapes: [
      { frets: [x, 4, 2, 3, 2, 4], fingers: [0, 3, 1, 2, 1, 4] },
      { frets: [x, x, 6, 6, 5, 6], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [9, x, 8, 9, 9, x], fingers: [2, 0, 1, 3, 4, 0] },
      { frets: [9, 11, 11, 9, 11, 9], fingers: [1, 2, 3, 1, 4, 1] },
    ],
  },
  {
    root: "C#",
    type: "add9",
    shapes: [
      { frets: [x, 4, 3, 1, 4, 1], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 4, 3, x, 4, 4], fingers: [0, 2, 1, 0, 3, 4] },
      { frets: [9, 8, x, 8, 9, x], fingers: [3, 1, 0, 2, 4, 0] },
      { frets: [x, x, 11, 10, 9, 11], fingers: [0, 0, 3, 2, 1, 4] },
    ],
  },
  {
    root: "C#",
    type: "9",
    shapes: [
      { frets: [x, 4, 3, 4, 4, 4], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
      { frets: [9, 8, 9, 8, x, x], fingers: [3, 1, 4, 2, 0, 0] },
      { frets: [9, 11, 9, 10, 9, 11], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 11, 10, 12, 11], fingers: [0, 0, 2, 1, 4, 3] },
    ],
  },
  {
    root: "C#",
    type: "maj9",
    shapes: [
      { frets: [x, 4, 1, 1, 1, 1], fingers: [0, 4, 1, 1, 1, 1] },
      { frets: [x, 4, 3, 5, 4, x], fingers: [0, 2, 1, 4, 3, 0] },
      { frets: [9, 8, 10, 8, 9, 8], fingers: [2, 1, 4, 1, 3, 1] },
      { frets: [x, x, 11, 10, 13, 11], fingers: [0, 0, 2, 1, 4, 3] },
    ],
  },
  {
    root: "C#",
    type: "m9",
    shapes: [
      { frets: [x, 4, 2, 4, 4, 4], fingers: [0, 2, 1, 3, 4, 4] },
      { frets: [x, 6, 6, 6, 5, 7], fingers: [0, 2, 2, 3, 1, 4] },
      { frets: [x, 7, 9, 8, 9, 9], fingers: [0, 1, 3, 2, 4, 4] },
      { frets: [9, 11, 9, 9, 9, 11], fingers: [1, 3, 1, 1, 1, 4] },
    ],
  },
  {
    root: "C#",
    type: "7#9",
    shapes: [
      { frets: [x, 4, 3, 4, 2, 0], fingers: [0, 3, 2, 4, 1, 0] },
      { frets: [x, 4, 3, 4, 5, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [x, 8, 9, 9, 9, 9], fingers: [0, 1, 2, 2, 3, 4] },
      { frets: [9, 11, 9, 10, 9, 12], fingers: [1, 3, 1, 2, 1, 4] },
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
    root: "D",
    type: "minor",
    shapes: [
      { frets: [x, x, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
      { frets: [x, 5, 7, 7, 6, 5], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
      { frets: [x, 8, 7, 7, 6, x], fingers: [0, 4, 2, 3, 1, 0] },
      { frets: [10, 12, 12, 10, 10, 10], fingers: [1, 3, 4, 1, 1, 1] },
    ],
  },
  {
    root: "D",
    type: "5",
    shapes: [
      { frets: [10, 12, 12, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 5, 7, 7, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      {
        frets: [x, x, 0, 2, 3, x],
        fingers: [0, 0, 0, 1, 3, 0],
        change: `${addedPower} ${fingersByHand}`,
      },
      { frets: [10, 12, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 5, 7, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "D",
    type: "sus2",
    shapes: [
      { frets: [x, x, 0, 2, 3, 0], fingers: [0, 0, 0, 2, 3, 0] },
      { frets: [x, x, 2, 2, 3, 5], fingers: [0, 0, 1, 1, 2, 4] },
      { frets: [x, 5, 7, 7, 5, 5], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [x, 7, 7, 7, 10, 10], fingers: [0, 1, 1, 1, 4, 4] },
    ],
  },
  {
    root: "D",
    type: "sus4",
    shapes: [
      { frets: [x, x, 0, 2, 3, 3], fingers: [0, 0, 0, 1, 2, 3] },
      { frets: [x, 5, 0, 0, 3, 5], fingers: [0, 3, 0, 0, 1, 4] },
      { frets: [x, 5, 7, 7, 8, 5], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [10, 12, 12, 12, 10, 10], fingers: [1, 2, 3, 4, 1, 1] },
    ],
  },
  {
    root: "D",
    type: "dim",
    shapes: [
      { frets: [x, x, 0, 1, x, 1], fingers: [0, 0, 0, 1, 0, 2] },
      { frets: [x, 5, 3, x, 3, 4], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 5, 6, 7, 6, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [10, 8, x, 10, 9, x], fingers: [3, 1, 0, 4, 2, 0] },
    ],
  },
  {
    root: "D",
    type: "aug",
    shapes: [
      { frets: [x, x, 0, 3, 3, 2], fingers: [0, 0, 0, 2, 3, 1] },
      { frets: [x, 5, 4, 3, 3, x], fingers: [0, 3, 2, 1, 1, 0] },
      { frets: [10, 9, 8, 7, 7, x], fingers: [4, 3, 2, 1, 1, 0] },
      { frets: [10, x, 12, 11, 11, x], fingers: [1, 0, 4, 2, 3, 0] },
    ],
  },
  {
    root: "D",
    type: "7",
    shapes: [
      { frets: [x, x, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3] },
      { frets: [x, 5, 4, 5, 3, x], fingers: [0, 3, 2, 4, 1, 0] },
      { frets: [x, 5, 7, 5, 7, 5], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [10, 12, 10, 11, 10, 10], fingers: [1, 3, 1, 2, 1, 1] },
    ],
  },
  {
    root: "D",
    type: "maj7",
    shapes: [
      { frets: [x, x, 0, 2, 2, 2], fingers: [0, 0, 0, 1, 1, 1] },
      { frets: [x, 5, 4, 2, 2, 2], fingers: [0, 4, 3, 1, 1, 1] },
      { frets: [x, 5, 7, 6, 7, 5], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
      { frets: [x, x, 7, 7, 7, 9], fingers: [0, 0, 1, 1, 1, 4] },
    ],
  },
  {
    root: "D",
    type: "m7",
    shapes: [
      { frets: [10, x, 10, 10, 10, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [x, x, 0, 2, 1, 1], fingers: [0, 0, 0, 2, 1, 1] },
      { frets: [x, 5, 7, 5, 6, 5], fingers: [0, 1, 3, 1, 2, 1] },
      { frets: [x, x, 7, 7, 6, 8], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [10, 12, 10, 10, 10, 10], fingers: [1, 3, 1, 1, 1, 1] },
    ],
  },
  {
    root: "D",
    type: "7sus4",
    shapes: [
      { frets: [x, x, 0, 2, 1, 3], fingers: [0, 0, 0, 2, 1, 4] },
      { frets: [x, 5, 5, 5, 3, x], fingers: [0, 2, 3, 4, 1, 0] },
      { frets: [x, 5, 7, 5, 8, 5], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [10, 12, 10, 12, 10, 10], fingers: [1, 3, 1, 4, 1, 1] },
    ],
  },
  {
    root: "D",
    type: "m7b5",
    shapes: [
      { frets: [x, x, 0, 1, 1, 1], fingers: [0, 0, 0, 1, 1, 1] },
      { frets: [x, 5, 3, 5, 3, 4], fingers: [0, 3, 1, 4, 1, 2] },
      { frets: [x, 5, 6, 5, 6, x], fingers: [0, 1, 3, 2, 4, 0] },
      {
        frets: [x, x, 0, 10, 9, 8],
        fingers: [0, 0, 0, 3, 2, 1],
        change: `${mutedAboveRoot} ${fingersByHand}`,
      },
    ],
  },
  {
    root: "D",
    type: "dim7",
    shapes: [
      { frets: [x, x, 0, 1, 0, 1], fingers: [0, 0, 0, 2, 0, 3] },
      { frets: [x, 5, 6, 4, 6, 4], fingers: [0, 2, 3, 1, 4, 1] },
      {
        frets: [x, x, 0, 10, 9, 7],
        fingers: [0, 0, 0, 4, 3, 1],
        change: `${mutedAboveRoot} ${fingersByHand}`,
      },
      { frets: [10, 11, 12, 10, 12, 10], fingers: [1, 2, 3, 1, 4, 1] },
    ],
  },
  {
    root: "D",
    type: "6",
    shapes: [
      { frets: [x, x, 0, 2, 0, 2], fingers: [0, 0, 0, 2, 0, 3] },
      { frets: [x, 5, 4, 4, 3, x], fingers: [0, 4, 2, 3, 1, 0] },
      { frets: [x, 5, 7, 7, 7, 7], fingers: [0, 1, 3, 3, 3, 4] },
      { frets: [7, 9, 7, 7, 10, 7], fingers: [1, 3, 1, 1, 4, 1] },
    ],
  },
  {
    root: "D",
    type: "m6",
    shapes: [
      { frets: [x, x, 0, 2, 0, 1], fingers: [0, 0, 0, 2, 0, 1] },
      { frets: [x, 5, 3, 4, 3, 5], fingers: [0, 3, 1, 2, 1, 4] },
      { frets: [x, 5, 7, x, 6, 7], fingers: [0, 1, 3, 0, 2, 4] },
      { frets: [10, x, 9, 10, 10, 10], fingers: [2, 0, 1, 3, 3, 3] },
    ],
  },
  {
    root: "D",
    type: "add9",
    shapes: [
      { frets: [x, 5, 4, 2, 5, 2], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 5, 7, 7, 7, 0], fingers: [0, 1, 2, 3, 4, 0] },
      { frets: [x, x, 0, 9, 7, 10], fingers: [0, 0, 0, 3, 1, 4] },
      { frets: [x, x, 12, 11, 10, 12], fingers: [0, 0, 3, 2, 1, 4] },
    ],
  },
  {
    root: "D",
    type: "9",
    shapes: [
      { frets: [x, 5, 4, 5, 5, 5], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
      { frets: [x, 7, 0, 7, 7, 8], fingers: [0, 1, 0, 2, 3, 4] },
      { frets: [10, 9, 10, 9, 10, x], fingers: [2, 1, 3, 1, 4, 0] },
      { frets: [10, 12, 10, 11, 10, 12], fingers: [1, 3, 1, 2, 1, 4] },
    ],
  },
  {
    root: "D",
    type: "maj9",
    shapes: [
      { frets: [x, 5, 2, 2, 2, 2], fingers: [0, 4, 1, 1, 1, 1] },
      {
        frets: [x, x, 0, 9, 7, 9],
        fingers: [0, 0, 0, 3, 1, 4],
        change: `${mutedAboveRoot} ${fingersByHand}`,
      },
      { frets: [10, x, 11, 11, 10, 12], fingers: [1, 0, 2, 3, 1, 4] },
    ],
  },
  {
    root: "D",
    type: "m9",
    shapes: [
      { frets: [1, 0, 0, 2, 1, 0], fingers: [1, 0, 0, 3, 2, 0] },
      { frets: [x, 5, 3, 5, 5, 5], fingers: [0, 2, 1, 3, 4, 4] },
      { frets: [x, 5, 7, 5, 6, 0], fingers: [0, 1, 4, 2, 3, 0] },
      { frets: [10, 12, 10, 10, 10, 12], fingers: [1, 3, 1, 1, 1, 4] },
    ],
  },
  {
    root: "D",
    type: "7#9",
    shapes: [
      { frets: [x, 5, 4, 5, 6, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [x, 8, 7, 7, 7, 8], fingers: [0, 2, 1, 1, 1, 3] },
      { frets: [10, 12, 10, 11, 10, 13], fingers: [1, 3, 1, 2, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "major",
    shapes: [
      { frets: [x, x, 1, 3, 4, 3], fingers: [0, 0, 1, 2, 4, 3] },
      { frets: [x, 6, 5, 3, 4, 3], fingers: [0, 4, 3, 1, 2, 1] },
      { frets: [x, 6, 8, 8, 8, 6], fingers: [0, 1, 2, 3, 4, 1] },
      { frets: [x, x, 8, 8, 8, 11], fingers: [0, 0, 1, 1, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "minor",
    shapes: [
      { frets: [x, x, 1, 3, 4, 2], fingers: [0, 0, 1, 3, 4, 2] },
      { frets: [x, x, 4, 3, 4, 2], fingers: [0, 0, 3, 2, 4, 1] },
      { frets: [x, 6, 8, 8, 7, 6], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
      { frets: [11, 13, 13, 11, 11, 11], fingers: [1, 3, 4, 1, 1, 1] },
    ],
  },
  {
    root: "Eb",
    type: "5",
    shapes: [
      { frets: [11, 13, 13, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 6, 8, 8, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 1, 3, 4, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [11, 13, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 6, 8, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "Eb",
    type: "sus2",
    shapes: [
      { frets: [x, x, 1, 3, 4, 1], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 6, 8, 8, 6, 6], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [11, 8, 8, 10, 11, x], fingers: [3, 1, 1, 2, 4, 0] },
      { frets: [11, 13, 13, x, 11, 13], fingers: [1, 2, 3, 0, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "sus4",
    shapes: [
      { frets: [x, x, 1, 3, 4, 4], fingers: [0, 0, 1, 2, 3, 4] },
      { frets: [x, 6, 8, 8, 9, 6], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [x, x, 8, 8, 9, x], fingers: [0, 0, 1, 1, 2, 0] },
      { frets: [11, 13, 13, 13, 11, 11], fingers: [1, 2, 3, 4, 1, 1] },
    ],
  },
  {
    root: "Eb",
    type: "dim",
    shapes: [
      { frets: [x, x, 1, 2, x, 2], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 6, 4, x, 4, 5], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 6, 7, 8, 7, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [11, 9, x, 11, 10, x], fingers: [3, 1, 0, 4, 2, 0] },
    ],
  },
  {
    root: "Eb",
    type: "aug",
    shapes: [
      { frets: [x, x, 5, 4, 4, 3], fingers: [0, 0, 4, 2, 3, 1] },
      { frets: [x, 6, 5, 4, 4, x], fingers: [0, 3, 2, 1, 1, 0] },
      { frets: [11, 10, 9, 8, 8, x], fingers: [4, 3, 2, 1, 1, 0] },
      { frets: [11, x, 13, 12, 12, x], fingers: [1, 0, 4, 2, 3, 0] },
    ],
  },
  {
    root: "Eb",
    type: "7",
    shapes: [
      { frets: [x, x, 1, 3, 2, 3], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 6, 8, 6, 8, 6], fingers: [0, 1, 3, 1, 4, 1] },
      { frets: [x, x, 8, 8, 8, 9], fingers: [0, 0, 1, 1, 1, 2] },
      { frets: [11, 13, 11, 12, 11, 11], fingers: [1, 3, 1, 2, 1, 1] },
    ],
  },
  {
    root: "Eb",
    type: "maj7",
    shapes: [
      { frets: [x, x, 1, 3, 3, 3], fingers: [0, 0, 1, 3, 3, 3], change: mutedA },
      { frets: [x, 6, 5, 3, 3, 3], fingers: [0, 4, 3, 1, 1, 1] },
      { frets: [x, 6, 8, 7, 8, 6], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
      { frets: [x, x, 8, 8, 8, 10], fingers: [0, 0, 1, 1, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "m7",
    shapes: [
      { frets: [11, x, 11, 11, 11, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [x, x, 1, 3, 2, 2], fingers: [0, 0, 1, 4, 2, 3] },
      { frets: [x, 6, 8, 6, 7, 6], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
      { frets: [x, x, 8, 8, 7, 9], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [11, 13, 11, 11, 11, 11], fingers: [1, 4, 1, 1, 1, 1] },
    ],
  },
  {
    root: "Eb",
    type: "7sus4",
    shapes: [
      { frets: [x, x, 1, 3, 2, 4], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 6, 6, 6, 4, 4], fingers: [0, 2, 3, 4, 1, 1] },
      { frets: [x, 6, 8, 6, 9, 6], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [11, 13, 11, 13, 11, 11], fingers: [1, 3, 1, 4, 1, 1] },
    ],
  },
  {
    root: "Eb",
    type: "m7b5",
    shapes: [
      { frets: [x, x, 1, 2, 2, 2], fingers: [0, 0, 1, 2, 2, 2] },
      { frets: [x, 6, 7, 6, 7, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [x, x, 7, 8, 7, 9], fingers: [0, 0, 1, 2, 1, 4] },
      { frets: [11, x, 11, 11, 10, x], fingers: [2, 0, 3, 4, 1, 0] },
    ],
  },
  {
    root: "Eb",
    type: "dim7",
    shapes: [
      { frets: [x, x, 1, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 6, 7, 5, 7, 5], fingers: [0, 2, 3, 1, 4, 1] },
      { frets: [x, x, 7, 8, 7, 8], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [11, x, 10, 11, 10, x], fingers: [2, 0, 1, 3, 1, 0] },
    ],
  },
  {
    root: "Eb",
    type: "6",
    shapes: [
      { frets: [x, x, 1, 3, 1, 3], fingers: [0, 0, 1, 3, 1, 4] },
      { frets: [x, 6, 5, 5, 4, x], fingers: [0, 4, 2, 3, 1, 0] },
      { frets: [x, 6, 8, 8, 8, 8], fingers: [0, 1, 3, 3, 3, 3] },
      { frets: [11, x, 10, 12, 11, x], fingers: [2, 0, 1, 4, 3, 0] },
    ],
  },
  {
    root: "Eb",
    type: "m6",
    shapes: [
      { frets: [x, x, 1, 3, 1, 2], fingers: [0, 0, 1, 3, 1, 2], change: mutedA },
      { frets: [x, 6, 4, 5, 4, 6], fingers: [0, 3, 1, 2, 1, 4] },
      { frets: [x, x, 8, 8, 7, 8], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [11, 13, 13, 11, 13, 11], fingers: [1, 2, 3, 1, 4, 1] },
    ],
  },
  {
    root: "Eb",
    type: "add9",
    shapes: [
      { frets: [x, 6, 5, 3, 6, 3], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 6, 5, 0, 6, 6], fingers: [0, 2, 1, 0, 3, 4] },
      { frets: [11, 10, x, 10, 11, x], fingers: [3, 1, 0, 2, 4, 0] },
      { frets: [x, x, 13, 12, 11, 13], fingers: [0, 0, 3, 2, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "9",
    shapes: [
      { frets: [x, x, 1, 0, 2, 1], fingers: [0, 0, 1, 0, 3, 2] },
      { frets: [x, 6, 5, 6, 6, 6], fingers: [0, 2, 1, 3, 3, 4] },
      { frets: [11, 10, 11, 10, x, x], fingers: [3, 1, 4, 2, 0, 0] },
      { frets: [11, 13, 11, 12, 11, 13], fingers: [1, 3, 1, 2, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "maj9",
    shapes: [
      { frets: [x, 6, 3, 3, 3, 3], fingers: [0, 4, 1, 1, 1, 1] },
      { frets: [x, 6, 5, 7, 6, x], fingers: [0, 2, 1, 4, 3, 0] },
      { frets: [x, 8, 8, 8, 8, 10], fingers: [0, 1, 1, 1, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "m9",
    shapes: [
      { frets: [x, 6, 4, 6, 6, 6], fingers: [0, 2, 1, 3, 4, 4] },
      { frets: [x, 9, 11, 10, 11, 11], fingers: [0, 1, 3, 2, 4, 4] },
      { frets: [11, 13, 11, 11, 11, 13], fingers: [1, 3, 1, 1, 1, 4] },
    ],
  },
  {
    root: "Eb",
    type: "7#9",
    shapes: [
      { frets: [x, x, 1, 0, 2, 2], fingers: [0, 0, 2, 0, 3, 4] },
      { frets: [x, 6, 5, 6, 7, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [x, 9, 8, 8, 8, 9], fingers: [0, 2, 1, 1, 1, 3] },
      { frets: [11, 10, 11, 11, x, x], fingers: [2, 1, 3, 4, 0, 0] },
    ],
  },
  {
    root: "E",
    type: "major",
    shapes: [
      { frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0] },
      { frets: [x, x, 2, 4, 5, 4], fingers: [0, 0, 1, 2, 4, 3] },
      { frets: [x, 7, 6, 4, 5, 4], fingers: [0, 4, 3, 1, 2, 1] },
      { frets: [x, 7, 9, 9, 9, 7], fingers: [0, 1, 2, 3, 4, 1] },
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
    root: "E",
    type: "5",
    shapes: [
      { frets: [12, 14, 14, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [0, 2, 2, x, x, x], fingers: [0, 2, 3, 0, 0, 0] },
      { frets: [x, 7, 9, 9, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 2, 4, 5, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [12, 14, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 7, 9, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "E",
    type: "sus2",
    shapes: [
      { frets: [x, x, 2, 4, 5, 2], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [0, 7, 9, 9, 7, 7], fingers: [0, 1, 3, 4, 1, 1] },
      { frets: [0, 9, 9, 9, 0, 0], fingers: [0, 1, 2, 3, 0, 0] },
    ],
  },
  {
    root: "E",
    type: "sus4",
    shapes: [
      { frets: [0, 2, 2, 2, 0, 0], fingers: [0, 2, 3, 4, 0, 0] },
      { frets: [0, 2, 2, 4, 5, 5], fingers: [0, 1, 1, 2, 3, 4] },
      { frets: [x, 7, 9, 9, 10, 7], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [x, x, 9, 9, 10, 0], fingers: [0, 0, 1, 1, 2, 0] },
    ],
  },
  {
    root: "E",
    type: "dim",
    shapes: [
      { frets: [x, x, 2, 3, x, 3], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 7, 5, x, 5, 6], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 7, 8, 9, 8, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [12, 10, x, 12, 11, x], fingers: [3, 1, 0, 4, 2, 0] },
    ],
  },
  {
    root: "E",
    type: "aug",
    shapes: [
      { frets: [0, 3, 2, 1, 1, 0], fingers: [0, 4, 3, 1, 2, 0] },
      { frets: [x, 7, 6, 5, 5, x], fingers: [0, 3, 2, 1, 1, 0] },
      { frets: [12, 11, 10, 9, 9, 0], fingers: [4, 3, 2, 1, 1, 0] },
    ],
  },
  {
    root: "E",
    type: "7",
    shapes: [
      { frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0] },
      { frets: [x, 7, 6, 7, 5, x], fingers: [0, 3, 2, 4, 1, 0] },
      { frets: [x, 7, 9, 7, 9, 7], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, 9, 9, 9, 10], fingers: [0, 0, 1, 1, 1, 2] },
    ],
  },
  {
    root: "E",
    type: "maj7",
    shapes: [
      { frets: [0, 2, 1, 1, 0, 0], fingers: [0, 3, 1, 2, 0, 0] },
      { frets: [x, x, 2, 4, 4, 4], fingers: [0, 0, 1, 3, 3, 3] },
      { frets: [x, 7, 6, 4, 4, 4], fingers: [0, 4, 3, 1, 1, 1] },
      { frets: [x, 7, 9, 8, 9, 7], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
    ],
  },
  {
    root: "E",
    type: "m7",
    shapes: [
      { frets: [12, x, 12, 12, 12, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [0, 2, 2, 0, 3, 0], fingers: [0, 2, 3, 0, 4, 0] },
      { frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0] },
      { frets: [0, 2, 2, 4, 3, 3], fingers: [0, 1, 1, 4, 2, 3] },
      { frets: [x, 7, 9, 7, 8, 7], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
      { frets: [x, x, 9, 9, 8, 10], fingers: [0, 0, 2, 3, 1, 4] },
    ],
  },
  {
    root: "E",
    type: "7sus4",
    shapes: [
      { frets: [0, 2, 0, 2, 0, 0], fingers: [0, 2, 0, 3, 0, 0] },
      { frets: [x, 7, 7, 7, 5, 5], fingers: [0, 2, 3, 4, 1, 1] },
      { frets: [x, 7, 9, 7, 10, 7], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, 9, 9, 10, 10], fingers: [0, 0, 1, 1, 2, 3] },
    ],
  },
  {
    root: "E",
    type: "m7b5",
    shapes: [
      { frets: [0, 1, 2, 3, 3, 3], fingers: [0, 1, 2, 3, 3, 3] },
      { frets: [x, 7, 8, 7, 8, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [x, x, 8, 9, 8, 10], fingers: [0, 0, 1, 2, 1, 4] },
      { frets: [12, x, 12, 12, 11, x], fingers: [2, 0, 3, 4, 1, 0] },
    ],
  },
  {
    root: "E",
    type: "dim7",
    shapes: [
      { frets: [0, 1, 2, 0, 2, 0], fingers: [0, 1, 2, 0, 3, 0] },
      { frets: [x, x, 2, 3, 2, 3], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 7, 8, 6, 8, x], fingers: [0, 2, 3, 1, 4, 0] },
      { frets: [12, x, 11, 12, 11, x], fingers: [2, 0, 1, 3, 1, 0] },
    ],
  },
  {
    root: "E",
    type: "6",
    shapes: [
      { frets: [0, 2, 2, 1, 2, 0], fingers: [0, 2, 3, 1, 4, 0] },
      { frets: [0, 2, 2, 4, 2, 4], fingers: [0, 1, 1, 3, 1, 4] },
      { frets: [x, 7, 6, 6, 5, x], fingers: [0, 4, 2, 3, 1, 0] },
      { frets: [x, 7, 9, 9, 9, 9], fingers: [0, 1, 3, 3, 3, 3] },
    ],
  },
  {
    root: "E",
    type: "m6",
    shapes: [
      { frets: [0, 2, 2, 0, 2, 0], fingers: [0, 1, 2, 0, 3, 0] },
      { frets: [0, 2, 2, 4, 2, 3], fingers: [0, 1, 1, 3, 1, 2] },
      { frets: [x, 7, 5, 6, 5, 7], fingers: [0, 3, 1, 2, 1, 4] },
      { frets: [x, x, 9, 9, 8, 9], fingers: [0, 0, 2, 3, 1, 4] },
    ],
  },
  {
    root: "E",
    type: "add9",
    shapes: [
      { frets: [0, 2, 2, 1, 0, 2], fingers: [0, 2, 3, 1, 0, 4] },
      { frets: [x, 7, 6, 4, 7, 4], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 7, 6, x, 7, 7], fingers: [0, 2, 1, 0, 3, 4] },
      { frets: [x, x, 14, 13, 12, 14], fingers: [0, 0, 3, 2, 1, 4] },
    ],
  },
  {
    root: "E",
    type: "9",
    shapes: [
      { frets: [0, 2, 0, 1, 0, 2], fingers: [0, 2, 0, 1, 0, 3] },
      { frets: [4, x, 2, 4, 3, 2], fingers: [3, 0, 1, 4, 2, 1] },
      { frets: [x, 7, 6, 7, 7, 7], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
      { frets: [0, 9, 9, 9, 9, 10], fingers: [0, 1, 1, 1, 1, 2] },
    ],
  },
  {
    root: "E",
    type: "maj9",
    shapes: [
      { frets: [0, 2, 1, 1, 0, 2], fingers: [0, 3, 1, 2, 0, 4] },
      { frets: [4, 2, 2, 4, 4, 2], fingers: [2, 1, 1, 3, 4, 1] },
      { frets: [x, 7, 6, 8, 7, x], fingers: [0, 2, 1, 4, 3, 0] },
    ],
  },
  {
    root: "E",
    type: "m9",
    shapes: [
      { frets: [0, 2, 0, 0, 0, 2], fingers: [0, 2, 0, 0, 0, 4] },
      { frets: [0, 2, 2, 0, 3, 2], fingers: [0, 1, 2, 0, 4, 3] },
      { frets: [x, 7, 5, 7, 7, 7], fingers: [0, 2, 1, 3, 4, 4] },
      { frets: [0, 10, 12, 11, 12, 10], fingers: [0, 1, 3, 2, 4, 1] },
    ],
  },
  {
    root: "E",
    type: "7#9",
    shapes: [
      { frets: [0, 2, 0, 1, 0, 3], fingers: [0, 2, 0, 1, 0, 4] },
      { frets: [0, 5, 0, 0, 3, 4], fingers: [0, 3, 0, 0, 1, 2] },
      { frets: [x, 7, 6, 7, 8, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [0, 10, 9, 9, 9, 10], fingers: [0, 2, 1, 1, 1, 3] },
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
    type: "minor",
    shapes: [
      { frets: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1] },
      { frets: [x, x, 3, 5, 6, 4], fingers: [0, 0, 1, 3, 4, 2] },
      { frets: [x, 8, 10, 10, 9, 8], fingers: [0, 1, 3, 4, 2, 1] },
      { frets: [13, 11, 10, 10, x, x], fingers: [4, 2, 1, 1, 0, 0] },
    ],
  },
  {
    root: "F",
    type: "5",
    shapes: [
      { frets: [1, 3, 3, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 8, 10, 10, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 3, 5, 6, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [1, 3, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 8, 10, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "F",
    type: "sus2",
    shapes: [
      { frets: [1, 3, 3, x, 1, 3], fingers: [1, 2, 3, 0, 1, 4] },
      { frets: [x, x, 3, 5, 6, 3], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 8, 10, 10, 8, 8], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [13, 10, 10, 12, 13, x], fingers: [3, 1, 1, 2, 4, 0] },
    ],
  },
  {
    root: "F",
    type: "sus4",
    shapes: [
      { frets: [1, 3, 3, 3, 1, 1], fingers: [1, 2, 3, 4, 1, 1] },
      { frets: [x, x, 3, 5, 6, 6], fingers: [0, 0, 1, 2, 3, 4] },
      { frets: [x, 8, 10, 10, 11, 8], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [x, x, 10, 10, 11, x], fingers: [0, 0, 1, 1, 2, 0] },
    ],
  },
  {
    root: "F",
    type: "dim",
    shapes: [
      { frets: [x, x, 3, 4, x, 4], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 8, 6, x, 6, 7], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 8, 9, 10, 9, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [13, 11, x, 13, 12, x], fingers: [3, 1, 0, 4, 2, 0] },
    ],
  },
  {
    root: "F",
    type: "aug",
    shapes: [
      { frets: [x, x, 3, 2, 2, 1], fingers: [0, 0, 4, 2, 3, 1] },
      { frets: [x, 8, 7, 6, 6, x], fingers: [0, 3, 2, 1, 1, 0] },
      { frets: [x, 8, x, 10, 10, 9], fingers: [0, 1, 0, 3, 4, 2] },
      { frets: [13, 12, 11, 10, 10, x], fingers: [4, 3, 2, 1, 1, 0] },
    ],
  },
  {
    root: "F",
    type: "7",
    shapes: [
      { frets: [1, 3, 1, 2, 1, 1], fingers: [1, 3, 1, 2, 1, 1] },
      { frets: [x, x, 3, 5, 4, 5], fingers: [0, 0, 1, 3, 2, 4], change: mutedA },
      { frets: [x, 8, 10, 8, 10, 8], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, 10, 10, 10, 11], fingers: [0, 0, 1, 1, 1, 2] },
    ],
  },
  {
    root: "F",
    type: "maj7",
    shapes: [
      { frets: [x, x, 3, 2, 1, 0], fingers: [0, 0, 3, 2, 1, 0] },
      { frets: [1, 3, 2, 2, 1, 1], fingers: [1, 4, 2, 3, 1, 1] },
      { frets: [x, x, 3, 5, 5, 5], fingers: [0, 0, 1, 3, 3, 3], change: mutedA },
      { frets: [x, 8, 10, 9, 10, 8], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
    ],
  },
  {
    root: "F",
    type: "m7",
    shapes: [
      { frets: [1, x, 1, 1, 1, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [1, 3, 1, 1, 1, 1], fingers: [1, 3, 1, 1, 1, 1] },
      { frets: [x, x, 3, 5, 4, 4], fingers: [0, 0, 1, 4, 2, 3] },
      { frets: [x, 8, 10, 8, 9, 8], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
      { frets: [x, x, 10, 10, 9, 11], fingers: [0, 0, 2, 3, 1, 4] },
    ],
  },
  {
    root: "F",
    type: "7sus4",
    shapes: [
      { frets: [1, 3, 1, 3, 1, 1], fingers: [1, 3, 1, 4, 1, 1] },
      { frets: [x, 8, 8, 8, 6, 6], fingers: [0, 2, 3, 4, 1, 1], change: mutedE },
      { frets: [x, 8, 10, 8, 11, 8], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, 10, 10, 11, 11], fingers: [0, 0, 1, 1, 3, 4] },
    ],
  },
  {
    root: "F",
    type: "m7b5",
    shapes: [
      { frets: [1, x, 1, 1, 0, x], fingers: [1, 0, 2, 3, 0, 0] },
      { frets: [x, x, 3, 4, 4, 4], fingers: [0, 0, 1, 2, 2, 2] },
      { frets: [x, 8, 9, 8, 9, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [13, 11, 13, 13, 0, x], fingers: [2, 1, 3, 4, 0, 0] },
    ],
  },
  {
    root: "F",
    type: "dim7",
    shapes: [
      { frets: [1, x, 0, 1, 0, 1], fingers: [1, 0, 0, 2, 0, 3] },
      { frets: [x, x, 3, 4, 3, 4], fingers: [0, 0, 1, 3, 1, 4] },
      { frets: [x, 8, 9, 7, 9, 7], fingers: [0, 2, 3, 1, 4, 1], change: mutedE },
      { frets: [13, x, 12, 13, 12, x], fingers: [3, 0, 1, 4, 2, 0] },
    ],
  },
  {
    root: "F",
    type: "6",
    shapes: [
      { frets: [1, x, 3, 2, 3, 1], fingers: [1, 0, 3, 2, 4, 1] },
      { frets: [x, x, 3, 5, 3, 5], fingers: [0, 0, 1, 3, 1, 4], change: mutedA },
      { frets: [x, 8, 7, 7, 6, x], fingers: [0, 4, 2, 3, 1, 0] },
      { frets: [x, 8, 10, 10, 10, 10], fingers: [0, 1, 3, 3, 3, 3], change: mutedE },
    ],
  },
  {
    root: "F",
    type: "m6",
    shapes: [
      { frets: [1, x, 0, 1, 1, 1], fingers: [1, 0, 0, 2, 3, 4] },
      { frets: [x, x, 3, 5, 3, 4], fingers: [0, 0, 1, 3, 1, 2] },
      { frets: [x, 8, 6, 7, 6, 8], fingers: [0, 3, 1, 2, 1, 4] },
      { frets: [x, x, 10, 10, 9, 10], fingers: [0, 0, 2, 3, 1, 4] },
    ],
  },
  {
    root: "F",
    type: "add9",
    shapes: [
      { frets: [x, x, 3, 2, 1, 3], fingers: [0, 0, 3, 2, 1, 4] },
      { frets: [x, x, 3, 0, 6, 5], fingers: [0, 0, 1, 0, 4, 3] },
      { frets: [x, 8, 7, 5, 8, 5], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 8, 7, 0, 8, 8], fingers: [0, 2, 1, 0, 3, 4] },
    ],
  },
  {
    root: "F",
    type: "9",
    shapes: [
      { frets: [1, 3, 1, 2, 1, 3], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 3, 2, 4, 3], fingers: [0, 0, 2, 1, 4, 3] },
      { frets: [x, 8, 7, 8, 8, 8], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
      { frets: [x, 10, 10, 10, 10, 11], fingers: [0, 1, 1, 1, 1, 2] },
    ],
  },
  {
    root: "F",
    type: "maj9",
    shapes: [
      { frets: [1, 0, 2, 0, 1, 0], fingers: [1, 0, 3, 0, 2, 0] },
      { frets: [x, 8, 7, 9, 8, x], fingers: [0, 2, 1, 4, 3, 0] },
    ],
  },
  {
    root: "F",
    type: "m9",
    shapes: [
      { frets: [1, 3, 1, 1, 1, 3], fingers: [1, 3, 1, 1, 1, 4] },
      { frets: [x, 3, 3, 0, 4, 4], fingers: [0, 1, 2, 0, 3, 4] },
      { frets: [x, 8, 6, 8, 8, 8], fingers: [0, 2, 1, 3, 4, 4] },
      { frets: [13, 11, 13, 0, 13, 13], fingers: [2, 1, 3, 0, 4, 4] },
    ],
  },
  {
    root: "F",
    type: "7#9",
    shapes: [
      { frets: [1, 3, 1, 2, 1, 4], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 3, 2, 4, 4], fingers: [0, 0, 2, 1, 3, 4] },
      { frets: [x, 8, 7, 8, 9, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [x, 11, 10, 10, 10, 11], fingers: [0, 2, 1, 1, 1, 3] },
    ],
  },
  {
    root: "F#",
    type: "major",
    shapes: [
      { frets: [2, 4, 4, 3, 2, 2], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, x, 4, 6, 7, 6], fingers: [0, 0, 1, 2, 4, 3], change: mutedA },
      { frets: [x, 9, 8, 6, 7, 6], fingers: [0, 4, 3, 1, 2, 1], change: mutedE },
      { frets: [x, 9, 11, 11, 11, 9], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
    ],
  },
  {
    root: "F#",
    type: "minor",
    shapes: [
      { frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1] },
      { frets: [x, x, 4, 6, 7, 5], fingers: [0, 0, 1, 3, 4, 2], change: mutedA },
      { frets: [x, x, 7, 6, 7, 5], fingers: [0, 0, 3, 2, 4, 1] },
      { frets: [x, 9, 11, 11, 10, 9], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
    ],
  },
  {
    root: "F#",
    type: "5",
    shapes: [
      { frets: [2, 4, 4, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 9, 11, 11, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 4, 6, 7, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [2, 4, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 9, 11, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "F#",
    type: "sus2",
    shapes: [
      { frets: [2, x, x, 1, 2, 2], fingers: [2, 0, 0, 1, 3, 4] },
      { frets: [x, x, 4, 6, 7, 4], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 9, 11, 11, 9, 9], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [14, 11, 11, 13, 14, x], fingers: [3, 1, 1, 2, 4, 0] },
    ],
  },
  {
    root: "F#",
    type: "sus4",
    shapes: [
      { frets: [2, 4, 4, 4, 2, 2], fingers: [1, 2, 3, 4, 1, 1] },
      { frets: [x, x, 4, 6, 7, 7], fingers: [0, 0, 1, 2, 3, 4], change: mutedA },
      { frets: [x, 9, 11, 11, 12, 9], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [x, x, 11, 11, 12, 14], fingers: [0, 0, 1, 1, 2, 4] },
    ],
  },
  {
    root: "F#",
    type: "dim",
    shapes: [
      { frets: [2, 0, x, 2, 1, x], fingers: [2, 0, 0, 3, 1, 0] },
      { frets: [x, x, 4, 5, x, 5], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 9, 7, x, 7, 8], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 9, 10, 11, 10, x], fingers: [0, 1, 2, 4, 3, 0] },
    ],
  },
  {
    root: "F#",
    type: "aug",
    shapes: [
      { frets: [x, x, 4, 3, 3, 2], fingers: [0, 0, 4, 2, 3, 1] },
      { frets: [x, x, 4, 3, 3, x], fingers: [0, 0, 2, 1, 1, 0] },
      { frets: [x, 9, 8, 7, 7, x], fingers: [0, 3, 2, 1, 1, 0] },
      { frets: [14, 13, 12, 11, 11, x], fingers: [4, 3, 2, 1, 1, 0] },
    ],
  },
  {
    root: "F#",
    type: "7",
    shapes: [
      { frets: [2, 4, 2, 3, 2, 2], fingers: [1, 3, 1, 2, 1, 1] },
      { frets: [x, x, 4, 6, 5, 6], fingers: [0, 0, 1, 3, 2, 4], change: mutedA },
      { frets: [x, 9, 8, 9, 7, x], fingers: [0, 3, 2, 4, 1, 0] },
      { frets: [x, 9, 11, 9, 11, 9], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "F#",
    type: "maj7",
    shapes: [
      { frets: [2, 4, 3, 3, 2, 2], fingers: [1, 4, 2, 3, 1, 1] },
      { frets: [x, x, 4, 6, 6, 6], fingers: [0, 0, 1, 3, 3, 3], change: mutedA },
      { frets: [x, 9, 8, 6, 6, 6], fingers: [0, 4, 3, 1, 1, 1] },
      { frets: [x, 9, 11, 10, 11, 9], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
    ],
  },
  {
    root: "F#",
    type: "m7",
    shapes: [
      { frets: [2, x, 2, 2, 2, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [2, 4, 2, 2, 2, 2], fingers: [1, 3, 1, 1, 1, 1] },
      { frets: [x, x, 4, 6, 5, 5], fingers: [0, 0, 1, 4, 2, 3] },
      { frets: [x, 9, 11, 9, 10, 9], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
      { frets: [x, x, 11, 11, 10, 12], fingers: [0, 0, 2, 3, 1, 4] },
    ],
  },
  {
    root: "F#",
    type: "7sus4",
    shapes: [
      { frets: [2, 4, 2, 4, 2, 2], fingers: [1, 3, 1, 4, 1, 1] },
      { frets: [x, x, 4, 6, 5, 7], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 9, 9, 9, 7, 7], fingers: [0, 2, 3, 4, 1, 1] },
      { frets: [x, 9, 11, 9, 12, 9], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "F#",
    type: "m7b5",
    shapes: [
      { frets: [2, 0, 2, 2, 1, 0], fingers: [2, 0, 3, 4, 1, 0] },
      { frets: [x, x, 4, 5, 5, 5], fingers: [0, 0, 1, 2, 2, 2] },
      { frets: [x, 9, 10, 9, 10, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [x, x, 10, 11, 10, 12], fingers: [0, 0, 1, 2, 1, 4] },
    ],
  },
  {
    root: "F#",
    type: "dim7",
    shapes: [
      { frets: [2, x, 1, 2, 1, x], fingers: [2, 0, 1, 3, 1, 0] },
      { frets: [2, 3, 4, 2, 4, 2], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 4, 5, 4, 5], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 9, 10, 8, 10, 8], fingers: [0, 2, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "F#",
    type: "6",
    shapes: [
      { frets: [2, x, 1, 3, 2, x], fingers: [2, 0, 1, 4, 3, 0] },
      { frets: [2, x, 4, 3, 4, 2], fingers: [1, 0, 3, 2, 4, 1] },
      { frets: [x, x, 4, 6, 4, 6], fingers: [0, 0, 1, 3, 1, 4], change: mutedA },
      { frets: [x, 9, 11, 11, 11, 11], fingers: [0, 1, 3, 3, 3, 3] },
    ],
  },
  {
    root: "F#",
    type: "m6",
    shapes: [
      { frets: [2, x, 1, 2, 2, 2], fingers: [2, 0, 1, 3, 3, 4] },
      { frets: [x, x, 4, 6, 4, 5], fingers: [0, 0, 1, 3, 1, 2], change: mutedA },
      { frets: [x, 9, 7, 8, 7, 9], fingers: [0, 3, 1, 2, 1, 4] },
      { frets: [x, 9, 11, 8, 10, x], fingers: [0, 2, 4, 1, 3, 0] },
    ],
  },
  {
    root: "F#",
    type: "add9",
    shapes: [
      { frets: [2, 1, x, 1, 2, 2], fingers: [3, 1, 0, 2, 4, 4] },
      { frets: [x, x, 4, 3, 2, 4], fingers: [0, 0, 3, 2, 1, 4] },
      { frets: [x, 9, 8, 6, 9, 6], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 9, 8, x, 9, 9], fingers: [0, 2, 1, 0, 3, 4] },
    ],
  },
  {
    root: "F#",
    type: "9",
    shapes: [
      { frets: [2, 4, 2, 3, 2, 4], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 4, 3, 5, 4], fingers: [0, 0, 2, 1, 4, 3] },
      { frets: [x, 9, 8, 9, 9, 9], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
      { frets: [x, 11, 11, 11, 11, 12], fingers: [0, 1, 1, 1, 1, 2] },
    ],
  },
  {
    root: "F#",
    type: "maj9",
    shapes: [
      { frets: [2, 1, 3, 1, 2, 1], fingers: [2, 1, 4, 1, 3, 1] },
      { frets: [2, x, 3, 3, 2, 4], fingers: [1, 0, 2, 3, 1, 4] },
      { frets: [x, x, 4, 3, 6, 4], fingers: [0, 0, 2, 1, 4, 3] },
      { frets: [9, 9, 8, 10, 9, x], fingers: [2, 2, 1, 4, 3, 0] },
    ],
  },
  {
    root: "F#",
    type: "m9",
    shapes: [
      { frets: [2, 0, 2, 1, 2, 0], fingers: [2, 0, 3, 1, 4, 0] },
      { frets: [2, 4, 2, 2, 2, 4], fingers: [1, 2, 1, 1, 1, 3] },
      { frets: [x, 9, 7, 9, 9, 9], fingers: [0, 2, 1, 3, 4, 4] },
    ],
  },
  {
    root: "F#",
    type: "7#9",
    shapes: [
      { frets: [2, 1, 2, 2, 2, 2], fingers: [2, 1, 3, 3, 3, 4] },
      { frets: [2, 4, 2, 3, 2, 5], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 4, 3, 5, 5], fingers: [0, 0, 2, 1, 3, 4] },
      { frets: [x, 9, 8, 9, 10, x], fingers: [0, 2, 1, 3, 4, 0] },
    ],
  },
  {
    root: "G",
    type: "major",
    shapes: [
      { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], change: listedTwice },
      { frets: [3, 5, 5, 4, 3, 3], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, x, 5, 7, 8, 7], fingers: [0, 0, 1, 2, 4, 3] },
      { frets: [x, 10, 9, 7, 8, 7], fingers: [0, 4, 3, 1, 2, 1], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "minor",
    shapes: [
      { frets: [3, 1, 0, 0, 3, 3], fingers: [2, 1, 0, 0, 3, 4] },
      { frets: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1] },
      { frets: [x, x, 5, 7, 8, 6], fingers: [0, 0, 1, 3, 4, 2] },
      { frets: [x, 10, 12, 12, 11, 10], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "5",
    shapes: [
      { frets: [3, 5, 5, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 10, 12, 12, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 5, 7, 8, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [3, 5, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 10, 12, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "G",
    type: "sus2",
    shapes: [
      { frets: [3, 0, 0, 0, 3, 3], fingers: [1, 0, 0, 0, 2, 3] },
      { frets: [x, x, 5, 7, 8, 5], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 10, 7, 7, 8, 10], fingers: [0, 3, 1, 1, 2, 4] },
      { frets: [x, 10, 12, 12, 10, 10], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "sus4",
    shapes: [
      { frets: [3, 3, 0, 0, 1, 3], fingers: [2, 3, 0, 0, 1, 4] },
      { frets: [3, 5, 5, 5, 3, 3], fingers: [1, 2, 3, 4, 1, 1] },
      { frets: [x, x, 5, 7, 8, 8], fingers: [0, 0, 1, 3, 4, 4], change: mutedA },
      { frets: [x, 10, 12, 12, 13, 10], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "dim",
    shapes: [
      { frets: [3, 1, x, 3, 2, x], fingers: [3, 1, 0, 4, 2, 0] },
      { frets: [x, x, 5, 6, x, 6], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 10, 11, 12, 11, x], fingers: [0, 1, 2, 4, 3, 0] },
    ],
  },
  {
    root: "G",
    type: "aug",
    shapes: [
      { frets: [3, 2, 1, 0, 0, x], fingers: [3, 2, 1, 0, 0, 0] },
      { frets: [3, x, 5, 4, 4, x], fingers: [1, 0, 4, 2, 3, 0] },
      { frets: [x, x, 5, 4, 4, x], fingers: [0, 0, 2, 1, 1, 0] },
      { frets: [x, 10, 9, 8, 8, x], fingers: [0, 3, 2, 1, 1, 0] },
    ],
  },
  {
    root: "G",
    type: "7",
    shapes: [
      { frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1] },
      { frets: [3, 5, 3, 4, 3, 3], fingers: [1, 3, 1, 2, 1, 1] },
      { frets: [x, x, 5, 7, 6, 7], fingers: [0, 0, 1, 3, 2, 4], change: mutedA },
      { frets: [x, 10, 12, 10, 12, 10], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "maj7",
    shapes: [
      { frets: [3, 2, 0, 0, 0, 2], fingers: [3, 2, 0, 0, 0, 1] },
      { frets: [3, 5, 4, 4, 3, 3], fingers: [1, 4, 2, 3, 1, 1] },
      { frets: [x, x, 5, 7, 7, 7], fingers: [0, 0, 1, 3, 3, 3], change: mutedA },
      { frets: [x, 10, 12, 11, 12, 10], fingers: [0, 1, 3, 2, 4, 1] },
    ],
  },
  {
    root: "G",
    type: "m7",
    shapes: [
      { frets: [3, x, 3, 3, 3, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [3, 5, 3, 3, 3, 3], fingers: [1, 3, 1, 1, 1, 1] },
      { frets: [x, x, 5, 7, 6, 6], fingers: [0, 0, 1, 4, 2, 3], change: mutedA },
      { frets: [x, 10, 8, 10, 8, 10], fingers: [0, 2, 1, 3, 1, 4] },
      { frets: [x, 10, 12, 10, 11, 10], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "7sus4",
    shapes: [
      { frets: [3, 3, 0, 0, 1, 1], fingers: [2, 3, 0, 0, 1, 1] },
      { frets: [3, 5, 3, 5, 3, 3], fingers: [1, 3, 1, 4, 1, 1] },
      { frets: [x, 10, 10, 10, 8, 8], fingers: [0, 2, 3, 4, 1, 1] },
      { frets: [x, 10, 12, 10, 13, 10], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "m7b5",
    shapes: [
      { frets: [3, x, x, 3, 2, 1], fingers: [3, 0, 0, 4, 2, 1] },
      { frets: [3, x, 3, 3, 2, x], fingers: [2, 0, 3, 4, 1, 0] },
      { frets: [x, x, 5, 6, 6, 6], fingers: [0, 0, 1, 2, 2, 2] },
      { frets: [x, 10, 11, 10, 11, x], fingers: [0, 1, 3, 2, 4, 0] },
    ],
  },
  {
    root: "G",
    type: "dim7",
    shapes: [
      { frets: [3, 1, x, 3, 2, 0], fingers: [3, 1, 0, 4, 2, 0] },
      { frets: [3, x, 2, 3, 2, 0], fingers: [3, 0, 1, 4, 2, 0] },
      { frets: [3, 4, 5, 3, 5, 3], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 5, 6, 5, 6], fingers: [0, 0, 1, 3, 2, 4] },
    ],
  },
  {
    root: "G",
    type: "6",
    shapes: [
      { frets: [3, 2, 0, 0, 0, 0], fingers: [2, 1, 0, 0, 0, 0] },
      { frets: [3, x, 2, 4, 3, x], fingers: [2, 0, 1, 4, 3, 0] },
      { frets: [x, x, 5, 7, 5, 7], fingers: [0, 0, 1, 3, 1, 4], change: mutedA },
      { frets: [x, 10, 12, 12, 12, 12], fingers: [0, 1, 3, 3, 3, 4] },
    ],
  },
  {
    root: "G",
    type: "m6",
    shapes: [
      { frets: [3, x, 2, 3, 3, 3], fingers: [2, 0, 1, 3, 4, 4] },
      { frets: [3, 5, 5, 3, 5, 3], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 5, 7, 5, 6], fingers: [0, 0, 1, 3, 1, 2], change: mutedA },
      { frets: [x, 10, 8, 9, 8, 10], fingers: [0, 3, 1, 2, 1, 4] },
    ],
  },
  {
    root: "G",
    type: "add9",
    shapes: [
      { frets: [3, 0, 0, 2, 0, 3], fingers: [2, 0, 0, 1, 0, 3] },
      { frets: [x, 10, 9, 7, 10, 7], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 10, 9, 0, 10, 10], fingers: [0, 2, 1, 0, 3, 4] },
    ],
  },
  {
    root: "G",
    type: "9",
    shapes: [
      { frets: [3, 0, 0, 0, 0, 1], fingers: [3, 0, 0, 0, 0, 1] },
      { frets: [3, 2, 3, 2, 3, x], fingers: [2, 1, 3, 1, 4, 0] },
      { frets: [3, 5, 3, 4, 3, 5], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, 10, 9, 10, 10, 10], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
    ],
  },
  {
    root: "G",
    type: "maj9",
    shapes: [
      { frets: [3, 0, 0, 0, 0, 2], fingers: [2, 0, 0, 0, 0, 1] },
      { frets: [3, 2, 4, 2, 3, 2], fingers: [2, 1, 4, 1, 3, 1] },
      { frets: [x, 10, 9, 11, 10, x], fingers: [0, 2, 1, 4, 3, 0] },
    ],
  },
  {
    root: "G",
    type: "m9",
    shapes: [
      { frets: [3, 0, 0, 3, 3, 1], fingers: [2, 0, 0, 3, 4, 1] },
      { frets: [3, 5, 3, 3, 3, 5], fingers: [1, 3, 1, 1, 1, 4] },
      { frets: [x, x, 7, 0, 6, 6], fingers: [0, 0, 2, 0, 1, 1] },
      { frets: [x, 10, 8, 10, 10, 10], fingers: [0, 2, 1, 3, 4, 4] },
    ],
  },
  {
    root: "G",
    type: "7#9",
    shapes: [
      { frets: [3, 2, 0, 3, 0, 1], fingers: [3, 2, 0, 4, 0, 1] },
      { frets: [3, 5, 3, 4, 6, 6], fingers: [1, 3, 1, 2, 4, 4] },
      { frets: [x, 5, 5, 4, 6, 6], fingers: [0, 2, 3, 1, 4, 4] },
      { frets: [x, 10, 9, 10, 11, x], fingers: [0, 2, 1, 3, 4, 0] },
    ],
  },
  {
    root: "Ab",
    type: "major",
    shapes: [
      { frets: [4, 3, 1, 1, 1, x], fingers: [3, 2, 1, 1, 1, 0] },
      { frets: [4, 6, 6, 5, 4, 4], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, x, 6, 8, 9, 8], fingers: [0, 0, 1, 2, 4, 3], change: mutedA },
      { frets: [x, 11, 10, 8, 9, 8], fingers: [0, 4, 3, 1, 2, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "minor",
    shapes: [
      { frets: [4, 6, 6, 4, 4, 4], fingers: [1, 3, 4, 1, 1, 1] },
      { frets: [x, x, 6, 8, 9, 7], fingers: [0, 0, 1, 3, 4, 2] },
      { frets: [x, x, 9, 8, 9, 7], fingers: [0, 0, 3, 2, 4, 1] },
      { frets: [x, 11, 13, 13, 12, 11], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "5",
    shapes: [
      { frets: [4, 6, 6, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 11, 13, 13, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 6, 8, 9, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [4, 6, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 11, 13, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "Ab",
    type: "sus2",
    shapes: [
      { frets: [4, x, x, 3, 4, 4], fingers: [2, 0, 0, 1, 3, 4] },
      { frets: [4, 6, 6, x, 4, 6], fingers: [1, 2, 3, 0, 1, 4] },
      { frets: [x, x, 6, 8, 9, 6], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 11, 13, 13, 11, 11], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "sus4",
    shapes: [
      { frets: [x, x, 1, 1, 2, 4], fingers: [0, 0, 1, 1, 2, 4] },
      { frets: [4, 6, 6, 6, 4, 4], fingers: [1, 2, 3, 4, 1, 1] },
      { frets: [x, x, 6, 8, 9, 9], fingers: [0, 0, 1, 2, 3, 4], change: mutedA },
      { frets: [x, 11, 13, 13, 14, 11], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "dim",
    shapes: [
      { frets: [4, 2, x, 4, 3, x], fingers: [3, 1, 0, 4, 2, 0] },
      { frets: [x, x, 6, 7, x, 7], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 11, 9, x, 9, 10], fingers: [0, 4, 1, 0, 2, 3] },
      { frets: [x, 11, 12, 13, 12, x], fingers: [0, 1, 2, 4, 3, 0] },
    ],
  },
  {
    root: "Ab",
    type: "aug",
    shapes: [
      { frets: [4, 3, 2, 1, 1, x], fingers: [4, 3, 2, 1, 1, 0] },
      { frets: [4, x, 6, 5, 5, x], fingers: [1, 0, 4, 2, 3, 0] },
      { frets: [x, x, 6, 5, 5, x], fingers: [0, 0, 2, 1, 1, 0] },
      { frets: [x, 11, 10, 9, 9, x], fingers: [0, 3, 2, 1, 1, 0] },
    ],
  },
  {
    root: "Ab",
    type: "7",
    shapes: [
      { frets: [x, x, 1, 1, 1, 2], fingers: [0, 0, 1, 1, 1, 2] },
      { frets: [4, 6, 4, 5, 4, 4], fingers: [1, 3, 1, 2, 1, 1] },
      { frets: [x, x, 6, 8, 7, 8], fingers: [0, 0, 1, 3, 2, 4], change: mutedA },
      { frets: [x, 11, 13, 11, 13, 11], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "maj7",
    shapes: [
      { frets: [4, 6, 5, 5, 4, 4], fingers: [1, 4, 2, 3, 1, 1] },
      { frets: [x, x, 6, 8, 8, 8], fingers: [0, 0, 1, 3, 3, 3], change: mutedA },
      { frets: [x, 11, 10, 12, 9, x], fingers: [0, 3, 2, 4, 1, 0] },
      { frets: [x, 11, 13, 12, 13, 11], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "m7",
    shapes: [
      { frets: [4, x, 4, 4, 4, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [4, 6, 4, 4, 4, 4], fingers: [1, 3, 1, 1, 1, 1] },
      { frets: [x, x, 6, 8, 7, 7], fingers: [0, 0, 1, 4, 2, 3], change: mutedA },
      { frets: [x, 11, 9, 11, 9, x], fingers: [0, 2, 1, 3, 1, 0] },
      { frets: [x, 11, 13, 11, 12, 11], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "7sus4",
    shapes: [
      { frets: [x, x, 1, 1, 2, 2], fingers: [0, 0, 1, 1, 2, 2] },
      { frets: [4, 6, 4, 6, 4, 4], fingers: [1, 3, 1, 4, 1, 1] },
      { frets: [x, 11, 11, 11, 9, 9], fingers: [0, 2, 3, 4, 1, 1] },
      { frets: [x, 11, 13, 11, 14, 11], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "m7b5",
    shapes: [
      { frets: [x, x, 0, 1, 0, 2], fingers: [0, 0, 0, 1, 0, 3] },
      { frets: [4, x, 4, 4, 3, x], fingers: [2, 0, 3, 4, 1, 0] },
      { frets: [x, x, 6, 7, 7, 7], fingers: [0, 0, 1, 2, 2, 2] },
      { frets: [x, 11, 12, 11, 12, x], fingers: [0, 1, 3, 2, 4, 0] },
    ],
  },
  {
    root: "Ab",
    type: "dim7",
    shapes: [
      { frets: [x, x, 0, 1, 0, 1], fingers: [0, 0, 0, 1, 0, 2] },
      { frets: [4, x, 3, 4, 3, 4], fingers: [2, 0, 1, 3, 1, 4] },
      { frets: [x, x, 6, 7, 6, 7], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 11, 12, 10, 12, 10], fingers: [0, 2, 3, 1, 4, 1], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "6",
    shapes: [
      { frets: [x, 3, 1, 1, 1, 1], fingers: [0, 3, 1, 1, 1, 1] },
      { frets: [4, x, 3, 5, 4, x], fingers: [2, 0, 1, 4, 3, 0] },
      { frets: [x, x, 6, 8, 6, 8], fingers: [0, 0, 1, 3, 1, 4], change: mutedA },
      { frets: [x, 11, 10, 10, 9, x], fingers: [0, 4, 2, 3, 1, 0] },
    ],
  },
  {
    root: "Ab",
    type: "m6",
    shapes: [
      { frets: [4, x, 3, 4, 4, x], fingers: [2, 0, 1, 3, 4, 0] },
      { frets: [4, 6, 6, 4, 6, 4], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 6, 8, 6, 7], fingers: [0, 0, 1, 3, 1, 2], change: mutedA },
      { frets: [x, 11, 9, 10, 9, 11], fingers: [0, 3, 1, 2, 1, 4] },
    ],
  },
  {
    root: "Ab",
    type: "add9",
    shapes: [
      { frets: [4, 3, x, 3, 4, x], fingers: [3, 1, 0, 2, 4, 0] },
      { frets: [x, x, 6, 5, 4, 6], fingers: [0, 0, 3, 2, 1, 4] },
      { frets: [x, 11, 10, 8, 11, 8], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 11, 10, x, 11, 11], fingers: [0, 2, 1, 0, 3, 4] },
    ],
  },
  {
    root: "Ab",
    type: "9",
    shapes: [
      { frets: [4, 3, 4, 3, 4, x], fingers: [2, 1, 3, 1, 4, 0] },
      { frets: [4, 6, 4, 5, 4, 6], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 6, 5, 7, 6], fingers: [0, 0, 2, 1, 4, 3] },
      { frets: [x, 11, 10, 11, 11, 11], fingers: [0, 2, 1, 3, 3, 4], change: mutedE },
    ],
  },
  {
    root: "Ab",
    type: "maj9",
    shapes: [
      { frets: [x, 1, 1, 1, 1, 3], fingers: [0, 1, 1, 1, 1, 4] },
      { frets: [4, 3, 5, 3, 4, 3], fingers: [2, 1, 4, 1, 3, 1] },
      { frets: [4, 6, 5, 5, 4, 6], fingers: [1, 3, 2, 2, 1, 4] },
      { frets: [11, 11, 10, 12, 11, x], fingers: [2, 2, 1, 4, 3, 0] },
    ],
  },
  {
    root: "Ab",
    type: "m9",
    shapes: [
      { frets: [4, 1, 1, 1, 0, 2], fingers: [4, 1, 1, 2, 0, 3] },
      { frets: [4, 6, 4, 4, 4, 6], fingers: [1, 3, 1, 1, 1, 4] },
      { frets: [7, 9, 8, 8, 9, 7], fingers: [1, 3, 2, 2, 4, 1] },
      { frets: [x, 11, 9, 11, 11, 11], fingers: [0, 2, 1, 3, 4, 4] },
    ],
  },
  {
    root: "Ab",
    type: "7#9",
    shapes: [
      { frets: [4, 3, 4, 4, 4, 4], fingers: [2, 1, 3, 3, 3, 4] },
      { frets: [4, 6, 4, 5, 7, 7], fingers: [1, 3, 1, 2, 4, 4] },
      { frets: [x, x, 6, 5, 7, 7], fingers: [0, 0, 3, 1, 4, 4] },
      { frets: [x, 11, 10, 11, 12, x], fingers: [0, 2, 1, 3, 4, 0] },
    ],
  },
  {
    root: "A",
    type: "major",
    shapes: [
      { frets: [x, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0] },
      { frets: [x, 0, 2, 2, 2, 5], fingers: [0, 0, 1, 1, 1, 4] },
      { frets: [5, 7, 7, 6, 5, 5], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, 0, 7, 9, 10, 9], fingers: [0, 0, 1, 2, 4, 3] },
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
  {
    root: "A",
    type: "5",
    shapes: [
      { frets: [5, 7, 7, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      {
        frets: [x, 0, 2, 2, x, x],
        fingers: [0, 0, 2, 3, 0, 0],
        change: `${addedPower} ${fingersByHand}`,
      },
      { frets: [x, x, 7, 9, 10, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [5, 7, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 0, 2, x, x, x], fingers: [0, 0, 1, 0, 0, 0] },
    ],
  },
  {
    root: "A",
    type: "sus2",
    shapes: [
      { frets: [x, 0, 2, 2, 0, 0], fingers: [0, 0, 2, 3, 0, 0] },
      { frets: [x, 0, 2, 4, 0, 0], fingers: [0, 0, 1, 4, 0, 0] },
      { frets: [x, x, 7, 9, 10, 7], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 0, 9, 9, 0, 0], fingers: [0, 0, 1, 2, 0, 0] },
    ],
  },
  {
    root: "A",
    type: "sus4",
    shapes: [
      { frets: [x, 0, 2, 2, 3, 0], fingers: [0, 0, 1, 2, 3, 0] },
      { frets: [x, 0, 0, x, 3, 0], fingers: [0, 0, 0, 0, 1, 0] },
      { frets: [5, 7, 7, 7, 5, 5], fingers: [1, 3, 3, 4, 1, 1] },
      { frets: [x, x, 7, 9, 10, 10], fingers: [0, 0, 1, 2, 3, 4], change: mutedA },
    ],
  },
  {
    root: "A",
    type: "dim",
    shapes: [
      { frets: [x, 0, 1, 2, 1, x], fingers: [0, 0, 1, 3, 2, 0] },
      { frets: [x, x, 7, 8, x, 8], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 12, 10, x, 10, 11], fingers: [0, 4, 1, 0, 2, 3] },
    ],
  },
  {
    root: "A",
    type: "aug",
    shapes: [
      { frets: [x, 0, 3, 2, 2, 1], fingers: [0, 0, 4, 2, 3, 1] },
      { frets: [5, 4, 3, 2, 2, x], fingers: [4, 3, 2, 1, 1, 0] },
      { frets: [5, x, 7, 6, 6, 5], fingers: [1, 0, 4, 2, 3, 1] },
      { frets: [x, 12, 11, 10, 10, x], fingers: [0, 3, 2, 1, 1, 0] },
    ],
  },
  {
    root: "A",
    type: "7",
    shapes: [
      { frets: [x, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0] },
      { frets: [x, 0, 2, 2, 2, 3], fingers: [0, 0, 1, 1, 1, 2] },
      { frets: [5, 7, 5, 6, 5, 5], fingers: [1, 3, 1, 2, 1, 1] },
      { frets: [x, 0, 7, 9, 8, 9], fingers: [0, 0, 1, 3, 2, 4] },
    ],
  },
  {
    root: "A",
    type: "maj7",
    shapes: [
      { frets: [x, 0, 2, 1, 2, 0], fingers: [0, 0, 2, 1, 3, 0] },
      { frets: [x, 0, 2, 2, 2, 4], fingers: [0, 0, 1, 1, 1, 4] },
      { frets: [5, 7, 6, 6, 5, 5], fingers: [1, 4, 2, 3, 1, 1] },
      { frets: [x, 0, 7, 9, 9, 9], fingers: [0, 0, 1, 3, 3, 3] },
    ],
  },
  {
    root: "A",
    type: "m7",
    shapes: [
      { frets: [x, 0, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0] },
      { frets: [x, 0, 2, 2, 1, 3], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [5, x, 5, 5, 5, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [x, 0, 5, 5, 5, 5], fingers: [0, 0, 1, 1, 1, 1] },
      { frets: [5, 7, 5, 5, 5, 5], fingers: [1, 3, 1, 1, 1, 1] },
      { frets: [x, x, 7, 9, 8, 8], fingers: [0, 0, 1, 4, 2, 3], change: mutedA },
    ],
  },
  {
    root: "A",
    type: "7sus4",
    shapes: [
      { frets: [x, 0, 2, 0, 3, 0], fingers: [0, 0, 2, 0, 3, 0] },
      { frets: [5, 7, 5, 7, 5, 5], fingers: [1, 3, 1, 4, 1, 1] },
      { frets: [x, 0, 7, 9, 8, 10], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [x, 12, 12, 12, 10, 10], fingers: [0, 2, 3, 4, 1, 1] },
    ],
  },
  {
    root: "A",
    type: "m7b5",
    shapes: [
      { frets: [x, 0, 1, 0, 1, x], fingers: [0, 0, 2, 0, 3, 0] },
      { frets: [5, x, 5, 5, 4, x], fingers: [2, 0, 3, 4, 1, 0] },
      { frets: [5, 6, 7, 5, 8, 5], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 7, 8, 8, 8], fingers: [0, 0, 1, 2, 2, 2] },
    ],
  },
  {
    root: "A",
    type: "dim7",
    shapes: [
      { frets: [x, 0, 1, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [5, x, 4, 5, 4, x], fingers: [2, 0, 1, 3, 1, 0] },
      { frets: [5, 6, 7, 5, 7, 5], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, 0, 7, 8, 7, 8], fingers: [0, 0, 1, 3, 2, 4] },
    ],
  },
  {
    root: "A",
    type: "6",
    shapes: [
      { frets: [x, 0, 2, 2, 2, 2], fingers: [0, 0, 1, 1, 1, 1] },
      { frets: [5, x, 4, 6, 5, x], fingers: [2, 0, 1, 4, 3, 0] },
      { frets: [5, 7, x, 6, 7, 5], fingers: [1, 3, 0, 2, 4, 1] },
      { frets: [x, 12, 11, 11, 10, x], fingers: [0, 4, 2, 3, 1, 0] },
    ],
  },
  {
    root: "A",
    type: "m6",
    shapes: [
      { frets: [x, 0, 2, 2, 1, 2], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [5, x, 4, 5, 5, 5], fingers: [2, 0, 1, 3, 3, 4] },
      { frets: [5, 7, 7, 5, 7, 5], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 7, 9, 7, 8], fingers: [0, 0, 1, 3, 1, 2], change: mutedA },
    ],
  },
  {
    root: "A",
    type: "add9",
    shapes: [
      { frets: [x, 0, 2, 4, 2, 0], fingers: [0, 0, 1, 3, 2, 0] },
      { frets: [x, x, 7, 6, 5, 7], fingers: [0, 0, 3, 2, 1, 4] },
      { frets: [x, 12, 11, 9, 12, 9], fingers: [0, 3, 2, 1, 4, 1] },
      { frets: [x, 12, 11, x, 12, 12], fingers: [0, 2, 1, 0, 3, 4] },
    ],
  },
  {
    root: "A",
    type: "9",
    shapes: [
      { frets: [5, 4, 2, 0, 0, 0], fingers: [4, 3, 1, 0, 0, 0] },
      { frets: [x, 0, 2, 4, 2, 3], fingers: [0, 0, 1, 3, 1, 2] },
      { frets: [5, 7, 5, 6, 5, 7], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, 12, 11, 12, 12, 12], fingers: [0, 2, 1, 3, 3, 3] },
    ],
  },
  {
    root: "A",
    type: "maj9",
    shapes: [
      { frets: [x, 0, 2, 4, 2, 4], fingers: [0, 0, 1, 3, 1, 4] },
      { frets: [5, 4, 6, 4, 5, 0], fingers: [2, 1, 4, 1, 3, 0] },
      { frets: [x, 0, 6, 6, 5, 7], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [12, 12, 11, 13, 12, x], fingers: [2, 2, 1, 4, 3, 0] },
    ],
  },
  {
    root: "A",
    type: "m9",
    shapes: [
      { frets: [x, 0, 2, 4, 1, 3], fingers: [0, 0, 2, 4, 1, 3] },
      { frets: [5, 7, 5, 5, 5, 7], fingers: [1, 3, 1, 1, 1, 4] },
      { frets: [8, 0, 9, 0, 8, 0], fingers: [1, 0, 3, 0, 2, 0] },
      { frets: [x, 12, 10, 12, 12, 12], fingers: [0, 2, 1, 3, 4, 4] },
    ],
  },
  {
    root: "A",
    type: "7#9",
    shapes: [
      { frets: [5, 7, 5, 6, 8, 8], fingers: [1, 3, 1, 2, 4, 4] },
      { frets: [x, x, 7, 6, 8, 8], fingers: [0, 0, 2, 1, 3, 4] },
      { frets: [x, 0, 10, 9, 8, 9], fingers: [0, 0, 4, 2, 1, 3] },
      { frets: [x, 12, 11, 12, 13, x], fingers: [0, 2, 1, 3, 4, 0] },
    ],
  },
  {
    root: "Bb",
    type: "major",
    shapes: [
      { frets: [x, 1, 3, 3, 3, 1], fingers: [0, 1, 2, 3, 4, 1] },
      { frets: [6, 5, 3, 3, 3, x], fingers: [4, 3, 1, 1, 1, 0] },
      { frets: [6, 8, 8, 7, 6, 6], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, x, 8, 10, 11, 10], fingers: [0, 0, 1, 2, 4, 3], change: mutedA },
    ],
  },
  {
    root: "Bb",
    type: "minor",
    shapes: [
      { frets: [x, 1, 3, 3, 2, 1], fingers: [0, 1, 3, 4, 2, 1] },
      { frets: [6, 8, 8, 6, 6, 6], fingers: [1, 3, 4, 1, 1, 1] },
      { frets: [x, x, 8, 6, 6, 6], fingers: [0, 0, 3, 1, 1, 1] },
      { frets: [x, x, 8, 10, 11, 9], fingers: [0, 0, 1, 3, 4, 2] },
    ],
  },
  {
    root: "Bb",
    type: "5",
    shapes: [
      { frets: [6, 8, 8, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 1, 3, 3, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 8, 10, 11, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [6, 8, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 1, 3, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "Bb",
    type: "sus2",
    shapes: [
      { frets: [x, 1, 3, 3, 1, 1], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [6, 3, 3, 5, 6, x], fingers: [3, 1, 1, 2, 4, 0] },
      { frets: [x, x, 8, 10, 11, 8], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 13, 10, 10, 11, 13], fingers: [0, 3, 1, 1, 2, 4] },
    ],
  },
  {
    root: "Bb",
    type: "sus4",
    shapes: [
      { frets: [x, 1, 3, 3, 4, 1], fingers: [0, 1, 2, 3, 4, 1] },
      { frets: [x, x, 3, 3, 4, 6], fingers: [0, 0, 1, 1, 2, 4] },
      { frets: [6, 8, 8, 8, 6, 6], fingers: [1, 3, 3, 3, 1, 1] },
      { frets: [x, x, 8, 10, 11, 11], fingers: [0, 0, 1, 2, 3, 4], change: mutedA },
    ],
  },
  {
    root: "Bb",
    type: "dim",
    shapes: [
      { frets: [x, 1, 2, 3, 2, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [6, 4, x, 6, 5, x], fingers: [3, 1, 0, 4, 2, 0] },
      { frets: [x, x, 8, 9, x, 9], fingers: [0, 0, 1, 2, 0, 3] },
      { frets: [x, 13, 11, x, 11, 12], fingers: [0, 4, 1, 0, 2, 3] },
    ],
  },
  {
    root: "Bb",
    type: "aug",
    shapes: [
      { frets: [x, 1, 4, 3, 3, x], fingers: [0, 1, 4, 2, 3, 0] },
      { frets: [6, 5, 4, 3, 3, x], fingers: [4, 3, 2, 1, 1, 0] },
      { frets: [x, x, 8, 7, 7, 6], fingers: [0, 0, 4, 2, 3, 1] },
      { frets: [x, x, 8, 7, 7, x], fingers: [0, 0, 2, 1, 1, 0] },
    ],
  },
  {
    root: "Bb",
    type: "7",
    shapes: [
      { frets: [x, 1, 3, 1, 3, 1], fingers: [0, 1, 3, 1, 4, 1] },
      { frets: [6, 8, 6, 7, 6, 6], fingers: [1, 3, 1, 2, 1, 1] },
      { frets: [x, x, 8, 10, 9, 10], fingers: [0, 0, 1, 3, 2, 4], change: mutedA },
      { frets: [x, 13, 12, 13, 11, x], fingers: [0, 3, 2, 4, 1, 0] },
    ],
  },
  {
    root: "Bb",
    type: "maj7",
    shapes: [
      { frets: [x, 1, 3, 2, 3, 1], fingers: [0, 1, 3, 2, 4, 1] },
      { frets: [x, x, 3, 3, 3, 5], fingers: [0, 0, 1, 1, 1, 4] },
      { frets: [6, 8, 7, 7, 6, 6], fingers: [1, 4, 2, 3, 1, 1] },
      { frets: [x, x, 8, 10, 10, 10], fingers: [0, 0, 1, 3, 3, 3], change: mutedA },
    ],
  },
  {
    root: "Bb",
    type: "m7",
    shapes: [
      { frets: [x, 1, 3, 1, 2, 1], fingers: [0, 1, 3, 1, 2, 1] },
      { frets: [x, x, 3, 3, 2, 4], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [6, 8, 6, 6, 6, 6], fingers: [1, 3, 1, 1, 1, 1] },
      { frets: [x, x, 8, 10, 9, 9], fingers: [0, 0, 1, 4, 2, 3], change: mutedA },
    ],
  },
  {
    root: "Bb",
    type: "7sus4",
    shapes: [
      { frets: [x, 1, 3, 1, 4, 1], fingers: [0, 1, 3, 1, 4, 1] },
      { frets: [x, x, 3, 3, 4, 4], fingers: [0, 0, 1, 1, 2, 2] },
      { frets: [6, 8, 6, 8, 6, 6], fingers: [1, 3, 1, 4, 1, 1] },
      { frets: [x, x, 8, 10, 9, 11], fingers: [0, 0, 1, 3, 2, 4] },
    ],
  },
  {
    root: "Bb",
    type: "m7b5",
    shapes: [
      { frets: [x, 1, 2, 1, 2, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [x, x, 2, 3, 2, 4], fingers: [0, 0, 1, 2, 1, 4] },
      { frets: [6, x, 6, 6, 5, x], fingers: [2, 0, 3, 4, 1, 0] },
      { frets: [x, x, 8, 9, 9, 9], fingers: [0, 0, 1, 2, 2, 2] },
    ],
  },
  {
    root: "Bb",
    type: "dim7",
    shapes: [
      { frets: [x, 1, 2, 0, 2, 0], fingers: [0, 1, 2, 0, 3, 0] },
      { frets: [x, x, 2, 3, 2, 3], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [6, 7, 8, 6, 8, 6], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 8, 9, 8, 9], fingers: [0, 0, 1, 3, 2, 4] },
    ],
  },
  {
    root: "Bb",
    type: "6",
    shapes: [
      { frets: [x, 1, 3, 3, 3, 3], fingers: [0, 1, 3, 3, 3, 3] },
      { frets: [6, 5, 0, 0, 6, 6], fingers: [2, 1, 0, 0, 3, 4] },
    ],
  },
  {
    root: "Bb",
    type: "m6",
    shapes: [
      { frets: [x, 1, 3, x, 2, 3], fingers: [0, 1, 3, 0, 2, 4] },
      { frets: [x, 4, 5, 3, 6, x], fingers: [0, 2, 3, 1, 4, 0] },
      { frets: [6, x, 5, 6, 6, 6], fingers: [2, 0, 1, 3, 3, 4] },
      { frets: [6, 8, 8, 6, 8, 6], fingers: [1, 2, 3, 1, 4, 1] },
    ],
  },
  {
    root: "Bb",
    type: "add9",
    shapes: [
      { frets: [x, 1, 0, 3, 1, 1], fingers: [0, 1, 0, 4, 2, 3] },
      { frets: [x, x, 8, 7, 6, 8], fingers: [0, 0, 3, 2, 1, 4] },
      { frets: [x, x, 8, 7, x, 8], fingers: [0, 0, 2, 1, 0, 3] },
      { frets: [x, 13, 12, 10, 13, 10], fingers: [0, 3, 2, 1, 4, 1] },
    ],
  },
  {
    root: "Bb",
    type: "9",
    shapes: [
      { frets: [x, 1, 0, 1, 1, 1], fingers: [0, 1, 0, 2, 3, 4] },
      { frets: [6, 5, 6, 5, 6, x], fingers: [2, 1, 3, 1, 4, 0] },
      { frets: [6, 8, 6, 7, 6, 8], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, 13, 12, 13, 13, 13], fingers: [0, 2, 1, 3, 3, 3] },
    ],
  },
  {
    root: "Bb",
    type: "maj9",
    shapes: [
      { frets: [1, 1, 0, 2, 1, x], fingers: [1, 1, 0, 3, 2, 0] },
      { frets: [6, 3, 3, 3, 3, 5], fingers: [4, 1, 1, 1, 1, 3] },
      { frets: [6, 5, 7, 5, 6, x], fingers: [2, 1, 4, 1, 3, 0] },
      { frets: [6, 8, 7, 7, 6, 8], fingers: [1, 3, 2, 2, 1, 4] },
    ],
  },
  {
    root: "Bb",
    type: "m9",
    shapes: [
      { frets: [6, 4, x, 5, 6, 4], fingers: [3, 1, 0, 2, 4, 1] },
      { frets: [6, 8, 6, 6, 6, 8], fingers: [1, 3, 1, 1, 1, 4] },
      { frets: [x, 13, 11, 13, 13, x], fingers: [0, 2, 1, 3, 4, 0] },
    ],
  },
  {
    root: "Bb",
    type: "7#9",
    shapes: [
      { frets: [x, 1, 0, 1, 2, x], fingers: [0, 1, 0, 2, 3, 0] },
      { frets: [6, 8, 6, 7, 9, 9], fingers: [1, 3, 1, 2, 4, 4] },
      { frets: [x, x, 8, 7, 9, 9], fingers: [0, 0, 2, 1, 3, 4] },
      { frets: [x, 13, 12, 13, 14, x], fingers: [0, 2, 1, 3, 4, 0] },
    ],
  },
  {
    root: "B",
    type: "major",
    shapes: [
      { frets: [x, 2, 4, 4, 4, 2], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [x, x, 4, 4, 4, 7], fingers: [0, 0, 1, 1, 1, 4] },
      { frets: [7, 9, 9, 8, 7, 7], fingers: [1, 3, 4, 2, 1, 1] },
      { frets: [x, x, 9, 11, 12, 11], fingers: [0, 0, 1, 2, 4, 3], change: mutedA },
    ],
  },
  {
    root: "B",
    type: "minor",
    shapes: [
      { frets: [x, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], change: mutedE },
      { frets: [7, 9, 9, 7, 7, 7], fingers: [1, 3, 4, 1, 1, 1] },
      { frets: [x, x, 9, 11, 12, 10], fingers: [0, 0, 1, 3, 4, 2] },
      { frets: [x, x, 12, 11, 12, 10], fingers: [0, 0, 3, 2, 4, 1] },
    ],
  },
  {
    root: "B",
    type: "5",
    shapes: [
      { frets: [7, 9, 9, x, x, x], fingers: [1, 3, 4, 0, 0, 0] },
      { frets: [x, 2, 4, 4, x, x], fingers: [0, 1, 3, 4, 0, 0], change: addedPower },
      { frets: [x, x, 9, 11, 12, x], fingers: [0, 0, 1, 3, 4, 0], change: addedPower },
      { frets: [7, 9, x, x, x, x], fingers: [1, 3, 0, 0, 0, 0] },
      { frets: [x, 2, 4, x, x, x], fingers: [0, 1, 3, 0, 0, 0] },
    ],
  },
  {
    root: "B",
    type: "sus2",
    shapes: [
      { frets: [x, 2, 4, 4, 2, 2], fingers: [0, 1, 3, 4, 1, 1], change: mutedE },
      { frets: [7, x, x, 6, 7, 7], fingers: [2, 0, 0, 1, 3, 4] },
      { frets: [x, x, 9, 11, 12, 9], fingers: [0, 0, 1, 3, 4, 1], change: mutedEA },
      { frets: [x, 14, 11, 11, 12, 14], fingers: [0, 3, 1, 1, 2, 4] },
    ],
  },
  {
    root: "B",
    type: "sus4",
    shapes: [
      { frets: [x, 2, 4, 4, 5, 2], fingers: [0, 1, 2, 3, 4, 1], change: mutedE },
      { frets: [x, x, 4, 4, 5, 7], fingers: [0, 0, 1, 1, 2, 4] },
      { frets: [7, 9, 9, 9, 7, 7], fingers: [1, 2, 3, 4, 1, 1] },
      { frets: [x, x, 9, 11, 12, 12], fingers: [0, 0, 1, 3, 4, 4], change: mutedA },
    ],
  },
  {
    root: "B",
    type: "dim",
    shapes: [
      { frets: [x, 2, 0, x, 0, 1], fingers: [0, 3, 0, 0, 0, 2] },
      { frets: [x, 2, 3, 4, 3, x], fingers: [0, 1, 2, 4, 3, 0] },
      { frets: [7, 5, x, 7, 6, x], fingers: [3, 1, 0, 4, 2, 0] },
      { frets: [x, x, 9, 10, x, 10], fingers: [0, 0, 1, 2, 0, 3] },
    ],
  },
  {
    root: "B",
    type: "aug",
    shapes: [
      { frets: [x, 2, 1, 0, 0, x], fingers: [0, 2, 1, 0, 0, 0] },
      { frets: [x, x, x, 4, 4, 3], fingers: [0, 0, 0, 2, 3, 1], change: mutedD },
      { frets: [7, x, 9, 8, 8, x], fingers: [1, 0, 4, 2, 3, 0] },
    ],
  },
  {
    root: "B",
    type: "7",
    shapes: [
      { frets: [x, 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4] },
      { frets: [x, 2, 4, 2, 4, 2], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, 4, 4, 4, 5], fingers: [0, 0, 1, 1, 1, 2] },
      { frets: [7, 9, 7, 8, 7, 7], fingers: [1, 3, 1, 2, 1, 1] },
    ],
  },
  {
    root: "B",
    type: "maj7",
    shapes: [
      { frets: [x, 2, 4, 3, 4, 2], fingers: [0, 1, 3, 2, 4, 1], change: mutedE },
      { frets: [x, x, 4, 4, 4, 6], fingers: [0, 0, 1, 1, 1, 4] },
      { frets: [7, 9, 8, 8, 7, 7], fingers: [1, 4, 2, 3, 1, 1] },
      { frets: [x, x, 9, 11, 11, 11], fingers: [0, 0, 1, 3, 3, 3], change: mutedA },
    ],
  },
  {
    root: "B",
    type: "m7",
    shapes: [
      { frets: [7, x, 7, 7, 7, x], fingers: [2, 0, 3, 3, 3, 0] },
      { frets: [x, 2, 4, 2, 3, 2], fingers: [0, 1, 3, 1, 2, 1], change: mutedE },
      { frets: [x, x, 4, 4, 3, 5], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [7, 9, 7, 7, 7, 7], fingers: [1, 3, 1, 1, 1, 1] },
      { frets: [x, x, 9, 11, 10, 10], fingers: [0, 0, 1, 4, 2, 3], change: mutedA },
    ],
  },
  {
    root: "B",
    type: "7sus4",
    shapes: [
      { frets: [x, 2, 2, 2, 0, 0], fingers: [0, 1, 2, 3, 0, 0] },
      { frets: [x, 2, 4, 2, 5, 2], fingers: [0, 1, 3, 1, 4, 1], change: mutedE },
      { frets: [x, x, 4, 4, 5, 5], fingers: [0, 0, 1, 1, 2, 2] },
      { frets: [7, 9, 7, 9, 7, 7], fingers: [1, 3, 1, 4, 1, 1] },
    ],
  },
  {
    root: "B",
    type: "m7b5",
    shapes: [
      { frets: [x, 2, 3, 2, 3, x], fingers: [0, 1, 3, 2, 4, 0] },
      { frets: [7, x, 7, 7, 6, x], fingers: [2, 0, 3, 4, 1, 0] },
      { frets: [7, 8, 9, 7, 10, 7], fingers: [1, 2, 3, 1, 4, 1] },
      { frets: [x, x, 9, 10, 10, 10], fingers: [0, 0, 1, 2, 2, 2] },
    ],
  },
  {
    root: "B",
    type: "dim7",
    shapes: [
      { frets: [x, 2, 3, 1, 3, 1], fingers: [0, 2, 3, 1, 4, 1] },
      { frets: [x, x, 3, 4, 3, 4], fingers: [0, 0, 1, 3, 2, 4] },
      { frets: [7, x, 6, 7, 6, x], fingers: [3, 0, 1, 4, 2, 0] },
      { frets: [7, 8, 9, 7, 9, 7], fingers: [1, 2, 3, 1, 4, 1] },
    ],
  },
  {
    root: "B",
    type: "6",
    shapes: [
      { frets: [x, 2, 1, 1, 0, x], fingers: [0, 3, 1, 2, 0, 0] },
      { frets: [x, 2, 4, 4, 4, 4], fingers: [0, 1, 3, 3, 3, 3] },
      { frets: [7, x, 9, 8, 9, x], fingers: [1, 0, 3, 2, 4, 0] },
      { frets: [x, x, 9, 11, 9, 11], fingers: [0, 0, 1, 3, 1, 4] },
    ],
  },
  {
    root: "B",
    type: "m6",
    shapes: [
      {
        frets: [x, 2, 0, 1, 0, 2],
        fingers: [0, 2, 0, 1, 0, 3],
        change: `${mutedE} ${fingersByHand}`,
      },
      { frets: [x, x, 4, 4, 3, 4], fingers: [0, 0, 2, 3, 1, 4] },
      { frets: [7, x, 6, 7, 7, x], fingers: [2, 0, 1, 3, 4, 0] },
      { frets: [7, 9, 9, 7, 9, 7], fingers: [1, 2, 3, 1, 4, 1] },
    ],
  },
  {
    root: "B",
    type: "add9",
    shapes: [
      { frets: [x, 2, 1, x, 2, 2], fingers: [0, 2, 1, 0, 3, 4] },
      { frets: [7, 6, x, 6, 7, 7], fingers: [3, 1, 0, 2, 4, 4] },
      { frets: [x, x, 9, 8, 7, 9], fingers: [0, 0, 3, 2, 1, 4] },
      { frets: [x, 14, 13, 11, 14, 11], fingers: [0, 3, 2, 1, 4, 1] },
    ],
  },
  {
    root: "B",
    type: "9",
    shapes: [
      { frets: [x, 2, 1, 2, 2, 2], fingers: [0, 2, 1, 3, 3, 4] },
      { frets: [7, 4, 4, 6, 4, 5], fingers: [4, 1, 1, 3, 1, 2] },
      { frets: [7, 9, 7, 8, 7, 9], fingers: [1, 3, 1, 2, 1, 4] },
      { frets: [x, x, 9, 8, 10, 9], fingers: [0, 0, 2, 1, 4, 3] },
    ],
  },
  {
    root: "B",
    type: "maj9",
    shapes: [
      { frets: [2, 2, 1, 3, 2, x], fingers: [2, 2, 1, 4, 3, 0] },
      { frets: [7, 6, 8, 6, 7, x], fingers: [2, 1, 4, 1, 3, 0] },
      { frets: [x, x, 9, 8, 11, 9], fingers: [0, 0, 2, 1, 4, 3] },
    ],
  },
  {
    root: "B",
    type: "m9",
    shapes: [
      { frets: [x, 2, 0, 2, 2, 2], fingers: [0, 1, 0, 2, 3, 4] },
      { frets: [x, 4, 4, 4, 3, 5], fingers: [0, 2, 3, 3, 1, 4] },
      { frets: [7, 9, 7, 7, 7, 9], fingers: [1, 3, 1, 1, 1, 4] },
      { frets: [10, 12, 11, 11, 12, 10], fingers: [1, 3, 2, 2, 4, 1] },
    ],
  },
  {
    root: "B",
    type: "7#9",
    shapes: [
      { frets: [x, 2, 1, 2, 3, x], fingers: [0, 2, 1, 3, 4, 0] },
      { frets: [7, 6, 0, 7, 0, 5], fingers: [3, 2, 0, 4, 0, 1] },
      { frets: [7, 9, 7, 8, 10, 10], fingers: [1, 3, 1, 2, 4, 4] },
      { frets: [x, x, 9, 8, 10, 10], fingers: [0, 0, 2, 1, 3, 4] },
    ],
  },
];
