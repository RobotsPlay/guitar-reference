import type { Chord, Interval } from "@/theory";

/** Words for screen readers, which skip or misread symbols such as # and b. */

const accidentalWords: Record<string, string> = {
  "#": " sharp",
  "##": " double sharp",
  b: " flat",
  bb: " double flat",
};

const intervalWords: Record<Interval, string> = {
  "1": "Root",
  "2": "second",
  b3: "flat third",
  "3": "third",
  "4": "fourth",
  b5: "flat fifth",
  "5": "fifth",
  "#5": "sharp fifth",
  "6": "sixth",
  bb7: "double flat seventh",
  b7: "flat seventh",
  "7": "seventh",
  "9": "ninth",
  "#9": "sharp ninth",
};

/** Such as "B double flat" for Bbb. */
export function noteInWords(note: string): string {
  return note.charAt(0) + (accidentalWords[note.slice(1)] ?? "");
}

/** Such as "flat third" for b3. */
export function intervalInWords(interval: Interval): string {
  return intervalWords[interval];
}

/** Such as "C sharp minor 7th" for C#m7. */
export function chordInWords({ root, typeName }: Chord): string {
  return `${noteInWords(root)} ${typeName.toLowerCase()}`;
}
