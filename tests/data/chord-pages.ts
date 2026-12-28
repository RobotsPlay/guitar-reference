/** Written from the spec's coverage list, never from the app. */
const symbols = [
  " major",
  " minor",
  "5",
  "sus2",
  "sus4",
  "dim",
  "aug",
  "7",
  "maj7",
  "m7",
  "7sus4",
  "m7b5",
  "dim7",
  "6",
  "m6",
  "add9",
  "9",
  "maj9",
  "m9",
  "7#9",
];

const roots = "C C# Db D D# Eb E F F# Gb G G# Ab A A# Bb B".split(" ");

/** Chords that key pages need, on roots without a full set of chord pages. */
const extraChords = [
  "Cb major",
  "Cbmaj7",
  "E#dim",
  "E#m7b5",
  "E#dim7",
  "B#dim",
  "B#m7b5",
  "B#dim7",
];

export const chordPages = [
  ...roots.flatMap((root) => symbols.map((symbol) => root + symbol)),
  ...extraChords,
];
