/**
 * The 39 usual shapes picked by hand, written out separately from the app's list. Everywhere else the
 * usual shape is the one nearest the nut with its root lowest.
 */
export const pickedUsualShapes: Record<string, string> = {
  "C# major": "x 4 6 6 6 4",
  "Eb major": "x 6 8 8 8 6",
  "Ab major": "4 6 6 5 4 4",
  "C minor": "x 3 5 5 4 3",
  "C# minor": "x 4 6 6 5 4",
  "Eb minor": "x 6 8 8 7 6",
  "G minor": "3 5 5 3 3 3",
  Eb5: "x 6 8 8 x x",
  Csus2: "x 3 5 5 3 3",
  Ebsus2: "x 6 8 8 6 6",
  Fsus2: "x x 3 5 6 3",
  "F#sus2": "x x 4 6 7 4",
  Absus2: "x x 6 8 9 6",
  "C#sus4": "x 4 6 6 7 4",
  Ebsus4: "x 6 8 8 9 6",
  Cdim: "x 3 4 5 4 x",
  "C#dim": "x 4 5 6 5 x",
  Bdim: "x 2 3 4 3 x",
  Eb7: "x 6 8 6 8 6",
  "C#maj7": "x 4 6 5 6 4",
  Ebmaj7: "x 6 8 7 8 6",
  Cm7: "x 3 5 3 4 3",
  Ebm7: "x 6 8 6 7 6",
  Em7: "0 2 0 0 0 0",
  Fm7: "1 3 1 1 1 1",
  "F#m7": "2 4 2 2 2 2",
  Gm7: "3 5 3 3 3 3",
  Abm7: "4 6 4 4 4 4",
  C7sus4: "x 3 5 3 6 3",
  "C#7sus4": "x 4 6 4 7 4",
  Eb7sus4: "x 6 8 6 9 6",
  Gm7b5: "3 x 3 3 2 x",
  A9: "x 0 2 4 2 3",
  "F#m9": "2 4 2 2 2 4",
  Gm9: "3 5 3 3 3 5",
  Abm9: "4 6 4 4 4 6",
  "C#7#9": "x 4 3 4 5 x",
  "Eb7#9": "x 6 5 6 7 x",
  "E7#9": "x 7 6 7 8 x",
};

/**
 * Chords whose nearest shapes start at the same fret, with the one that should win. Three-note
 * power chords come before two-note ones.
 */
export const tiedUsualShapes: Record<string, string> = {
  C5: "x 3 5 5 x x",
  "C#5": "x 4 6 6 x x",
  D5: "x x 0 2 3 x",
  E5: "0 2 2 x x x",
  F5: "1 3 3 x x x",
  "F#5": "2 4 4 x x x",
  G5: "3 5 5 x x x",
  Ab5: "4 6 6 x x x",
  A5: "x 0 2 2 x x",
  Bb5: "x 1 3 3 x x",
  B5: "x 2 4 4 x x",
  "F major": "1 3 3 2 1 1",
  "E minor": "0 2 2 0 0 0",
  "A major": "x 0 2 2 2 0",
};
