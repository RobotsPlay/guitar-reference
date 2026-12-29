/**
 * Every shape of eight sample chords, copied out by hand from chords-db with the agreed corrections,
 * in the order the page should show them. Frets run from the low E string to the high E string.
 * Bass is given where the root isn't lowest.
 */
export const sampleShapes: { chord: string; shapes: { frets: string; bass?: string }[] }[] = [
  {
    chord: "C major",
    shapes: [
      { frets: "x 3 2 0 1 0" },
      { frets: "x 3 5 5 5 3" },
      { frets: "8 10 10 9 8 8" },
      { frets: "x x 5 5 5 8", bass: "G" },
    ],
  },
  {
    chord: "F major",
    shapes: [
      { frets: "1 3 3 2 1 1" },
      { frets: "x x 3 2 1 1" },
      { frets: "x x 3 5 6 5" },
      { frets: "x 8 7 5 6 5" },
      { frets: "x 8 10 10 10 8" },
    ],
  },
  {
    chord: "G major",
    shapes: [
      { frets: "3 2 0 0 0 3" },
      { frets: "3 5 5 4 3 3" },
      { frets: "x x 5 7 8 7" },
      { frets: "x 10 9 7 8 7" },
    ],
  },
  {
    chord: "D major",
    shapes: [
      { frets: "x x 0 2 3 2" },
      { frets: "x 5 4 2 3 2" },
      { frets: "x 5 7 7 7 5" },
      { frets: "10 12 12 11 10 10" },
    ],
  },
  {
    chord: "A minor",
    shapes: [
      { frets: "x 0 2 2 1 0" },
      { frets: "x 0 2 5 5 5" },
      { frets: "5 7 7 5 5 5" },
      { frets: "x 0 7 9 10 8" },
    ],
  },
  {
    chord: "E minor",
    shapes: [
      { frets: "0 2 2 0 0 0" },
      { frets: "0 2 2 4 5 3" },
      { frets: "x 7 9 9 8 7" },
      { frets: "12 10 9 9 x x" },
    ],
  },
  {
    chord: "Cdim7",
    shapes: [
      { frets: "x 3 4 2 4 2" },
      { frets: "8 x 7 8 7 x" },
      { frets: "x x 10 11 10 11" },
      { frets: "x x 1 2 1 2", bass: "Eb" },
    ],
  },
  {
    chord: "Fsus2",
    shapes: [
      { frets: "x x 3 5 6 3" },
      { frets: "1 3 3 x 1 3" },
      { frets: "x 8 10 10 8 8" },
      { frets: "13 10 10 12 13 x" },
    ],
  },
];
