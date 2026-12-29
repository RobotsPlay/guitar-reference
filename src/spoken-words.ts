import type { ChartLabel } from "@/chart-label";
import type { Chord, ChordShape, Interval, Key, PlayedNote, Scale } from "@/theory";

/** Words for screen readers, which skip or misread symbols such as # and b. */

const accidentalWords: Record<string, string> = {
  "": "",
  "#": " sharp",
  "##": " double sharp",
  b: " flat",
  bb: " double flat",
};

const intervalWords: Record<Interval, string> = {
  "1": "Root",
  b2: "flat second",
  "2": "second",
  b3: "flat third",
  "3": "third",
  "4": "fourth",
  "#4": "sharp fourth",
  b5: "flat fifth",
  "5": "fifth",
  "#5": "sharp fifth",
  b6: "flat sixth",
  "6": "sixth",
  bb7: "double flat seventh",
  b7: "flat seventh",
  "7": "seventh",
  "9": "ninth",
  "#9": "sharp ninth",
};

const numeralWords: Record<string, string> = {
  i: "one",
  ii: "two",
  iii: "three",
  iv: "four",
  v: "five",
  vi: "six",
  vii: "seven",
};

/** Such as "B double flat" for Bbb. */
export function noteInWords(note: string): string {
  const accidental = accidentalWords[note.slice(1)];
  if (accidental === undefined) throw new Error(`No words for the note "${note}"`);
  return note.charAt(0) + accidental;
}

/** Such as "flat third" for b3. */
export function intervalInWords(interval: Interval): string {
  return intervalWords[interval];
}

/** Such as "C sharp minor 7th" for C#m7. */
export function chordInWords({ root, type }: Chord): string {
  return `${noteInWords(root)} ${type.name.toLowerCase()}`;
}

/** Such as "C sharp Dorian" for C# Dorian. */
export function scaleInWords({ root, type }: Scale): string {
  return `${noteInWords(root)} ${type.name}`;
}

/** Such as "C sharp minor" for C# minor. */
export function keyInWords({ root, mode }: Key): string {
  return `${noteInWords(root)} ${mode}`;
}

/** Only the number, such as "seven" for viiø7. The chord's name says the rest. */
export function numeralInWords(numeral: string): string {
  const words = numeralWords[/^[iv]*/i.exec(numeral)![0].toLowerCase()];
  if (!words) throw new Error(`No words for the numeral "${numeral}"`);
  return words;
}

/**
 * A chord chart line by line: its barres, then every string from low to high, such as
 * "A string, fret 3, finger 3". The last part follows the chosen label.
 */
export function shapeInWords({ strings, barres }: ChordShape, label: ChartLabel): string[] {
  const stringName = (string: number) => `${strings[string]!.name} string`;

  const barreLines = barres.map(({ fret, finger, from, to }) => {
    const barre = `Barre at fret ${fret}, ${stringName(from)} to ${stringName(to)}`;
    return label === "fingers" ? `${barre}, finger ${finger}` : barre;
  });
  const stringLines = strings.map(({ played }, string) =>
    [stringName(string), ...(played ? playedInWords(played, label) : ["not played"])].join(", "),
  );
  return [...barreLines, ...stringLines];
}

function playedInWords({ fret, finger, note, interval }: PlayedNote, label: ChartLabel) {
  const place = fret === 0 ? "open" : `fret ${fret}`;
  if (label === "notes") return [place, noteInWords(note)];
  if (label === "intervals") return [place, intervalInWords(interval)];
  return finger ? [place, `finger ${finger}`] : [place];
}
