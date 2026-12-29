import { Note } from "tonal";

/** Our interval labels, matched to Tonal's names for them. */
const tonalNames = {
  "1": "1P",
  b2: "2m",
  "2": "2M",
  b3: "3m",
  "3": "3M",
  "4": "4P",
  "#4": "4A",
  b5: "5d",
  "5": "5P",
  "#5": "5A",
  b6: "6m",
  "6": "6M",
  bb7: "7d",
  b7: "7m",
  "7": "7M",
  "9": "9M",
  "#9": "9A",
} as const;

export type Interval = keyof typeof tonalNames;

export function noteAbove(root: string, interval: Interval): string {
  const note = Note.transpose(root, tonalNames[interval]);
  if (!note) throw new Error(`No note is a ${interval} above "${root}"`);
  return note;
}

/** The root that has this note at the given interval above it, such as D for C at a b7. */
export function rootBelow(note: string, interval: Interval): string {
  const root = Note.transpose(note, `-${tonalNames[interval]}`);
  if (!root) throw new Error(`"${note}" is not a ${interval} above any root`);
  return root;
}

/** The everyday name of a double sharp or flat, such as A for Bbb. Other notes have none. */
export function simpleName(note: string): string | undefined {
  return Math.abs(Note.get(note).alt) > 1 ? Note.simplify(note) : undefined;
}

/** How high a note with its octave sounds, such as E2, counted in half steps. */
export function heightOf(note: string): number {
  const height = Note.midi(note);
  if (height === null) throw new Error(`"${note}" has no octave`);
  return height;
}

/** The note's place among the 12 pitches, counting up from C. */
export function pitchOf(note: string): number {
  return Note.chroma(note);
}
