/**
 * Notes copied from published references, never from the app or from Tonal.
 * Every entry names its source, which prints that chord's or scale's notes with this spelling.
 *
 * All 20 chord types, 12 scale types and 30 key signatures are here, and every chord and scale
 * with a double sharp or flat under the name the picker opens. The counting rules cover the rest.
 */
export interface ChordAnswer {
  chord: string;
  type: string;
  notes: { note: string; interval: string }[];
  source: string;
}

export interface ScaleAnswer {
  scale: string;
  type: string;
  notes: { note: string; interval: string }[];
  source: string;
}

export interface KeyAnswer {
  key: string;
  /** Such as "4 sharps" or "no sharps or flats". */
  signature: string;
  notes: string[];
  source: string;
}

export const chordAnswers: ChordAnswer[] = [
  {
    chord: "C major",
    type: "major",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
    ],
    source: "https://en.wikipedia.org/wiki/Major_chord",
  },
  {
    chord: "C minor",
    type: "minor",
    notes: [
      { note: "C", interval: "1" },
      { note: "Eb", interval: "b3" },
      { note: "G", interval: "5" },
    ],
    source: "https://en.wikipedia.org/wiki/Minor_chord",
  },
  {
    chord: "C5",
    type: "5",
    notes: [
      { note: "C", interval: "1" },
      { note: "G", interval: "5" },
    ],
    source: "https://en.wikipedia.org/wiki/Power_chord",
  },
  {
    chord: "Csus2",
    type: "sus2",
    notes: [
      { note: "C", interval: "1" },
      { note: "D", interval: "2" },
      { note: "G", interval: "5" },
    ],
    source: "https://www.musicca.com/dictionary/chords/c-suspended-second",
  },
  {
    chord: "Csus4",
    type: "sus4",
    notes: [
      { note: "C", interval: "1" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
    ],
    source: "https://www.musicca.com/dictionary/chords/c-suspended-fourth",
  },
  {
    chord: "Ebdim",
    type: "dim",
    notes: [
      { note: "Eb", interval: "1" },
      { note: "Gb", interval: "b3" },
      { note: "Bbb", interval: "b5" },
    ],
    source: "https://en.wikipedia.org/wiki/Diminished_triad",
  },
  {
    chord: "F#aug",
    type: "aug",
    notes: [
      { note: "F#", interval: "1" },
      { note: "A#", interval: "3" },
      { note: "C##", interval: "#5" },
    ],
    source: "https://en.wikipedia.org/wiki/Augmented_triad",
  },
  {
    chord: "Baug",
    type: "aug",
    notes: [
      { note: "B", interval: "1" },
      { note: "D#", interval: "3" },
      { note: "F##", interval: "#5" },
    ],
    source: "https://en.wikipedia.org/wiki/Augmented_triad",
  },
  {
    chord: "C7",
    type: "7",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://en.wikipedia.org/wiki/Dominant_seventh_chord",
  },
  {
    chord: "Cmaj7",
    type: "maj7",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
      { note: "B", interval: "7" },
    ],
    source: "https://en.wikipedia.org/wiki/Major_seventh_chord",
  },
  {
    chord: "Cm7",
    type: "m7",
    notes: [
      { note: "C", interval: "1" },
      { note: "Eb", interval: "b3" },
      { note: "G", interval: "5" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://en.wikipedia.org/wiki/Minor_seventh_chord",
  },
  {
    chord: "C7sus4",
    type: "7sus4",
    notes: [
      { note: "C", interval: "1" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/chords/c-dominant-seventh-suspended-fourth",
  },
  {
    chord: "Ebm7b5",
    type: "m7b5",
    notes: [
      { note: "Eb", interval: "1" },
      { note: "Gb", interval: "b3" },
      { note: "Bbb", interval: "b5" },
      { note: "Db", interval: "b7" },
    ],
    source: "https://en.wikipedia.org/wiki/Half-diminished_seventh_chord",
  },
  {
    chord: "Cdim7",
    type: "dim7",
    notes: [
      { note: "C", interval: "1" },
      { note: "Eb", interval: "b3" },
      { note: "Gb", interval: "b5" },
      { note: "Bbb", interval: "bb7" },
    ],
    source: "https://en.wikipedia.org/wiki/Diminished_seventh_chord",
  },
  {
    chord: "Ebdim7",
    type: "dim7",
    notes: [
      { note: "Eb", interval: "1" },
      { note: "Gb", interval: "b3" },
      { note: "Bbb", interval: "b5" },
      { note: "Dbb", interval: "bb7" },
    ],
    source: "https://en.wikipedia.org/wiki/Diminished_seventh_chord",
  },
  {
    chord: "Fdim7",
    type: "dim7",
    notes: [
      { note: "F", interval: "1" },
      { note: "Ab", interval: "b3" },
      { note: "Cb", interval: "b5" },
      { note: "Ebb", interval: "bb7" },
    ],
    source: "https://en.wikipedia.org/wiki/Diminished_seventh_chord",
  },
  {
    chord: "Bbdim7",
    type: "dim7",
    notes: [
      { note: "Bb", interval: "1" },
      { note: "Db", interval: "b3" },
      { note: "Fb", interval: "b5" },
      { note: "Abb", interval: "bb7" },
    ],
    source: "https://en.wikipedia.org/wiki/Diminished_seventh_chord",
  },
  {
    chord: "C6",
    type: "6",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
      { note: "A", interval: "6" },
    ],
    source: "https://en.wikipedia.org/wiki/Added_tone_chord",
  },
  {
    chord: "Cm6",
    type: "m6",
    notes: [
      { note: "C", interval: "1" },
      { note: "Eb", interval: "b3" },
      { note: "G", interval: "5" },
      { note: "A", interval: "6" },
    ],
    source: "https://en.wikipedia.org/wiki/Sixth_chord",
  },
  {
    chord: "Cadd9",
    type: "add9",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
      { note: "D", interval: "9" },
    ],
    source: "https://en.wikipedia.org/wiki/Ninth_chord",
  },
  {
    chord: "C9",
    type: "9",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
      { note: "Bb", interval: "b7" },
      { note: "D", interval: "9" },
    ],
    source: "https://en.wikipedia.org/wiki/Ninth_chord",
  },
  {
    chord: "Cmaj9",
    type: "maj9",
    notes: [
      { note: "C", interval: "1" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
      { note: "B", interval: "7" },
      { note: "D", interval: "9" },
    ],
    source: "https://en.wikipedia.org/wiki/Ninth_chord",
  },
  {
    chord: "Cm9",
    type: "m9",
    notes: [
      { note: "C", interval: "1" },
      { note: "Eb", interval: "b3" },
      { note: "G", interval: "5" },
      { note: "Bb", interval: "b7" },
      { note: "D", interval: "9" },
    ],
    source: "https://en.wikipedia.org/wiki/Ninth_chord",
  },
  {
    chord: "E7#9",
    type: "7#9",
    notes: [
      { note: "E", interval: "1" },
      { note: "G#", interval: "3" },
      { note: "B", interval: "5" },
      { note: "D", interval: "b7" },
      { note: "F##", interval: "#9" },
    ],
    source: "https://www.fachords.com/guitar-chord/e/7-sharp-9",
  },
  {
    chord: "F#7#9",
    type: "7#9",
    notes: [
      { note: "F#", interval: "1" },
      { note: "A#", interval: "3" },
      { note: "C#", interval: "5" },
      { note: "E", interval: "b7" },
      { note: "G##", interval: "#9" },
    ],
    source: "https://www.fachords.com/guitar-chord/f-sharp/7-sharp-9",
  },
  {
    chord: "B7#9",
    type: "7#9",
    notes: [
      { note: "B", interval: "1" },
      { note: "D#", interval: "3" },
      { note: "F#", interval: "5" },
      { note: "A", interval: "b7" },
      { note: "C##", interval: "#9" },
    ],
    source: "https://www.fachords.com/guitar-chord/b/7-sharp-9",
  },
];

export const scaleAnswers: ScaleAnswer[] = [
  {
    scale: "C major",
    type: "major",
    notes: [
      { note: "C", interval: "1" },
      { note: "D", interval: "2" },
      { note: "E", interval: "3" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
      { note: "A", interval: "6" },
      { note: "B", interval: "7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-major",
  },
  {
    scale: "C Dorian",
    type: "Dorian",
    notes: [
      { note: "C", interval: "1" },
      { note: "D", interval: "2" },
      { note: "Eb", interval: "b3" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
      { note: "A", interval: "6" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-dorian",
  },
  {
    scale: "C Phrygian",
    type: "Phrygian",
    notes: [
      { note: "C", interval: "1" },
      { note: "Db", interval: "b2" },
      { note: "Eb", interval: "b3" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
      { note: "Ab", interval: "b6" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-phrygian",
  },
  {
    scale: "C Lydian",
    type: "Lydian",
    notes: [
      { note: "C", interval: "1" },
      { note: "D", interval: "2" },
      { note: "E", interval: "3" },
      { note: "F#", interval: "#4" },
      { note: "G", interval: "5" },
      { note: "A", interval: "6" },
      { note: "B", interval: "7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-lydian",
  },
  {
    scale: "C Mixolydian",
    type: "Mixolydian",
    notes: [
      { note: "C", interval: "1" },
      { note: "D", interval: "2" },
      { note: "E", interval: "3" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
      { note: "A", interval: "6" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-mixolydian",
  },
  {
    scale: "C natural minor",
    type: "natural minor",
    notes: [
      { note: "C", interval: "1" },
      { note: "D", interval: "2" },
      { note: "Eb", interval: "b3" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
      { note: "Ab", interval: "b6" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-natural-minor",
  },
  {
    scale: "Eb Locrian",
    type: "Locrian",
    notes: [
      { note: "Eb", interval: "1" },
      { note: "Fb", interval: "b2" },
      { note: "Gb", interval: "b3" },
      { note: "Ab", interval: "4" },
      { note: "Bbb", interval: "b5" },
      { note: "Cb", interval: "b6" },
      { note: "Db", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/e-flat-locrian",
  },
  {
    scale: "C major pentatonic",
    type: "major pentatonic",
    notes: [
      { note: "C", interval: "1" },
      { note: "D", interval: "2" },
      { note: "E", interval: "3" },
      { note: "G", interval: "5" },
      { note: "A", interval: "6" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-major-pentatonic",
  },
  {
    scale: "C minor pentatonic",
    type: "minor pentatonic",
    notes: [
      { note: "C", interval: "1" },
      { note: "Eb", interval: "b3" },
      { note: "F", interval: "4" },
      { note: "G", interval: "5" },
      { note: "Bb", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/c-minor-pentatonic",
  },
  {
    scale: "Eb blues",
    type: "blues",
    notes: [
      { note: "Eb", interval: "1" },
      { note: "Gb", interval: "b3" },
      { note: "Ab", interval: "4" },
      { note: "Bbb", interval: "b5" },
      { note: "Bb", interval: "5" },
      { note: "Db", interval: "b7" },
    ],
    source: "https://www.musicca.com/dictionary/scales/e-flat-blues",
  },
  {
    scale: "G# harmonic minor",
    type: "harmonic minor",
    notes: [
      { note: "G#", interval: "1" },
      { note: "A#", interval: "2" },
      { note: "B", interval: "b3" },
      { note: "C#", interval: "4" },
      { note: "D#", interval: "5" },
      { note: "E", interval: "b6" },
      { note: "F##", interval: "7" },
    ],
    source: "https://pulse.berklee.edu/scales/g-sharp-harmonic-minor-scale.html",
  },
  {
    scale: "G# melodic minor",
    type: "melodic minor",
    notes: [
      { note: "G#", interval: "1" },
      { note: "A#", interval: "2" },
      { note: "B", interval: "b3" },
      { note: "C#", interval: "4" },
      { note: "D#", interval: "5" },
      { note: "E#", interval: "6" },
      { note: "F##", interval: "7" },
    ],
    source: "https://muted.io/g-sharp-minor-scale/",
  },
];

/** Major keys, then minor keys, each from C up. */
export const keyAnswers: KeyAnswer[] = [
  {
    key: "C major",
    signature: "no sharps or flats",
    notes: ["C", "D", "E", "F", "G", "A", "B"],
    source: "https://en.wikipedia.org/wiki/C_major",
  },
  {
    key: "C# major",
    signature: "7 sharps",
    notes: ["C#", "D#", "E#", "F#", "G#", "A#", "B#"],
    source: "https://en.wikipedia.org/wiki/C-sharp_major",
  },
  {
    key: "Db major",
    signature: "5 flats",
    notes: ["Db", "Eb", "F", "Gb", "Ab", "Bb", "C"],
    source: "https://en.wikipedia.org/wiki/D-flat_major",
  },
  {
    key: "D major",
    signature: "2 sharps",
    notes: ["D", "E", "F#", "G", "A", "B", "C#"],
    source: "https://en.wikipedia.org/wiki/D_major",
  },
  {
    key: "Eb major",
    signature: "3 flats",
    notes: ["Eb", "F", "G", "Ab", "Bb", "C", "D"],
    source: "https://en.wikipedia.org/wiki/E-flat_major",
  },
  {
    key: "E major",
    signature: "4 sharps",
    notes: ["E", "F#", "G#", "A", "B", "C#", "D#"],
    source: "https://en.wikipedia.org/wiki/E_major",
  },
  {
    key: "F major",
    signature: "1 flat",
    notes: ["F", "G", "A", "Bb", "C", "D", "E"],
    source: "https://en.wikipedia.org/wiki/F_major",
  },
  {
    key: "F# major",
    signature: "6 sharps",
    notes: ["F#", "G#", "A#", "B", "C#", "D#", "E#"],
    source: "https://en.wikipedia.org/wiki/F-sharp_major",
  },
  {
    key: "Gb major",
    signature: "6 flats",
    notes: ["Gb", "Ab", "Bb", "Cb", "Db", "Eb", "F"],
    source: "https://en.wikipedia.org/wiki/G-flat_major",
  },
  {
    key: "G major",
    signature: "1 sharp",
    notes: ["G", "A", "B", "C", "D", "E", "F#"],
    source: "https://en.wikipedia.org/wiki/G_major",
  },
  {
    key: "Ab major",
    signature: "4 flats",
    notes: ["Ab", "Bb", "C", "Db", "Eb", "F", "G"],
    source: "https://en.wikipedia.org/wiki/A-flat_major",
  },
  {
    key: "A major",
    signature: "3 sharps",
    notes: ["A", "B", "C#", "D", "E", "F#", "G#"],
    source: "https://en.wikipedia.org/wiki/A_major",
  },
  {
    key: "Bb major",
    signature: "2 flats",
    notes: ["Bb", "C", "D", "Eb", "F", "G", "A"],
    source: "https://en.wikipedia.org/wiki/B-flat_major",
  },
  {
    key: "B major",
    signature: "5 sharps",
    notes: ["B", "C#", "D#", "E", "F#", "G#", "A#"],
    source: "https://en.wikipedia.org/wiki/B_major",
  },
  {
    key: "Cb major",
    signature: "7 flats",
    notes: ["Cb", "Db", "Eb", "Fb", "Gb", "Ab", "Bb"],
    source: "https://en.wikipedia.org/wiki/C-flat_major",
  },
  {
    key: "C minor",
    signature: "3 flats",
    notes: ["C", "D", "Eb", "F", "G", "Ab", "Bb"],
    source: "https://en.wikipedia.org/wiki/C_minor",
  },
  {
    key: "C# minor",
    signature: "4 sharps",
    notes: ["C#", "D#", "E", "F#", "G#", "A", "B"],
    source: "https://en.wikipedia.org/wiki/C-sharp_minor",
  },
  {
    key: "D minor",
    signature: "1 flat",
    notes: ["D", "E", "F", "G", "A", "Bb", "C"],
    source: "https://en.wikipedia.org/wiki/D_minor",
  },
  {
    key: "D# minor",
    signature: "6 sharps",
    notes: ["D#", "E#", "F#", "G#", "A#", "B", "C#"],
    source: "https://en.wikipedia.org/wiki/D-sharp_minor",
  },
  {
    key: "Eb minor",
    signature: "6 flats",
    notes: ["Eb", "F", "Gb", "Ab", "Bb", "Cb", "Db"],
    source: "https://en.wikipedia.org/wiki/E-flat_minor",
  },
  {
    key: "E minor",
    signature: "1 sharp",
    notes: ["E", "F#", "G", "A", "B", "C", "D"],
    source: "https://en.wikipedia.org/wiki/E_minor",
  },
  {
    key: "F minor",
    signature: "4 flats",
    notes: ["F", "G", "Ab", "Bb", "C", "Db", "Eb"],
    source: "https://en.wikipedia.org/wiki/F_minor",
  },
  {
    key: "F# minor",
    signature: "3 sharps",
    notes: ["F#", "G#", "A", "B", "C#", "D", "E"],
    source: "https://en.wikipedia.org/wiki/F-sharp_minor",
  },
  {
    key: "G minor",
    signature: "2 flats",
    notes: ["G", "A", "Bb", "C", "D", "Eb", "F"],
    source: "https://en.wikipedia.org/wiki/G_minor",
  },
  {
    key: "G# minor",
    signature: "5 sharps",
    notes: ["G#", "A#", "B", "C#", "D#", "E", "F#"],
    source: "https://en.wikipedia.org/wiki/G-sharp_minor",
  },
  {
    key: "Ab minor",
    signature: "7 flats",
    notes: ["Ab", "Bb", "Cb", "Db", "Eb", "Fb", "Gb"],
    source: "https://en.wikipedia.org/wiki/A-flat_minor",
  },
  {
    key: "A minor",
    signature: "no sharps or flats",
    notes: ["A", "B", "C", "D", "E", "F", "G"],
    source: "https://en.wikipedia.org/wiki/A_minor",
  },
  {
    key: "A# minor",
    signature: "7 sharps",
    notes: ["A#", "B#", "C#", "D#", "E#", "F#", "G#"],
    source: "https://en.wikipedia.org/wiki/A-sharp_minor",
  },
  {
    key: "Bb minor",
    signature: "5 flats",
    notes: ["Bb", "C", "Db", "Eb", "F", "Gb", "Ab"],
    source: "https://en.wikipedia.org/wiki/B-flat_minor",
  },
  {
    key: "B minor",
    signature: "2 sharps",
    notes: ["B", "C#", "D", "E", "F#", "G", "A"],
    source: "https://en.wikipedia.org/wiki/B_minor",
  },
];

export function publishedKeyNotes(name: string): string[] {
  const answer = keyAnswers.find(({ key }) => key === name);
  if (!answer) throw new Error(`No published signature for ${name}`);
  return answer.notes;
}
