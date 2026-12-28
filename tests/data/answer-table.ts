/**
 * Notes copied from published references, never from the app or from Tonal.
 * Every entry names its source.
 */
export interface ChordAnswer {
  chord: string;
  notes: { note: string; interval: string }[];
  source: string;
}

export const chordAnswers: ChordAnswer[] = [
  {
    chord: "C major",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
    ],
    source: "https://en.wikipedia.org/wiki/Major_chord",
  },
];
