/** Roots with a page for every chord type and scale type. */
export const roots = [
  "C",
  "C#",
  "Db",
  "D",
  "D#",
  "Eb",
  "E",
  "F",
  "F#",
  "Gb",
  "G",
  "G#",
  "Ab",
  "A",
  "A#",
  "Bb",
  "B",
];

/**
 * Each root's other name. E# and B# point to F and C, but not the reverse: few players look for
 * those names.
 */
export const aliasRoots: Record<string, string> = {
  "C#": "Db",
  Db: "C#",
  "D#": "Eb",
  Eb: "D#",
  "F#": "Gb",
  Gb: "F#",
  "G#": "Ab",
  Ab: "G#",
  "A#": "Bb",
  Bb: "A#",
  B: "Cb",
  Cb: "B",
  "E#": "F",
  "B#": "C",
};
