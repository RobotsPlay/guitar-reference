import { chordNotes, type Chord } from "./chords";
import { pitchOf, type Interval } from "./intervals";
import { standard } from "./tunings/standard";
import type { Finger, StoredShape, Tuning } from "./tunings/tuning";

export interface PlayedNote {
  /** 0 is the open string. */
  fret: number;
  /** Which finger holds the string. An open string has none. */
  finger?: Finger;
  /** The simple name where the chord's own spelling is a double sharp or flat. */
  note: string;
  interval: Interval;
}

export interface ShapeString {
  /** Such as A or low E. */
  name: string;
  /** Missing when the string isn't played. */
  played?: PlayedNote;
}

/** One finger holding several strings. */
export interface Barre {
  fret: number;
  finger: Finger;
  /** The places of its first and last string in the shape's strings. */
  from: number;
  to: number;
}

export interface ChordShape {
  /** The shape most players would reach for first. Each chord has one. */
  isUsual: boolean;
  /** Lowest string first. */
  strings: ShapeString[];
  /** From the lowest fret up. */
  barres: Barre[];
  /** The lowest fret held by a finger. */
  lowestFret: number;
  /** The lowest note, when that isn't the root. */
  bassNote?: string;
}

/** The chord's shapes: the usual one, then the rest from the nut up, those without the root lowest last. */
export function chordShapes(chord: Chord, tuning: Tuning = standard): ChordShape[] {
  const stored = tuning.chordShapes?.find(
    ({ root, type }) => type === chord.type.symbol && pitchOf(root) === pitchOf(chord.root),
  );
  const shapes = stored?.shapes.map((shape) => buildShape(chord, tuning, shape)) ?? [];

  shapes.sort(
    (one, other) =>
      Number(one.bassNote !== undefined) - Number(other.bassNote !== undefined) ||
      one.lowestFret - other.lowestFret,
  );
  // The usual shape is the root-lowest one nearest the nut, so sorting has put it first.
  return shapes.map((shape, place) => ({ ...shape, isUsual: place === 0 }));
}

function buildShape(chord: Chord, tuning: Tuning, { frets, fingers }: StoredShape) {
  const names = stringNames(tuning);
  const notes = chordNotes(chord);

  const strings = tuning.openStrings.map((openString, string): ShapeString => {
    const name = names[string]!;
    const fret = frets[string];
    if (fret === null || fret === undefined) return { name };

    const pitch = (pitchOf(openString) + fret) % 12;
    const chordNote = notes.find(({ note }) => pitchOf(note) === pitch);
    if (!chordNote) throw new Error(`${chord.name} has a wrong note on its ${name} string`);
    const { note, simpleNote, interval } = chordNote;
    return {
      name,
      played: { fret, finger: fingers[string] || undefined, note: simpleNote ?? note, interval },
    };
  });

  const played = strings.flatMap((string) => string.played ?? []);
  const lowest = played[0];
  return {
    strings,
    barres: findBarres(strings),
    lowestFret: Math.min(...played.flatMap(({ fret }) => (fret > 0 ? fret : []))),
    bassNote: lowest?.interval === "1" ? undefined : lowest?.note,
  };
}

/** A finger on more than one string is a barre from the first of them to the last. */
function findBarres(strings: ShapeString[]): Barre[] {
  const barres = new Map<Finger, Barre>();
  strings.forEach(({ played }, string) => {
    if (!played?.finger) return;
    const { finger, fret } = played;
    const barre = barres.get(finger);
    if (barre) barre.to = string;
    else barres.set(finger, { fret, finger, from: string, to: string });
  });
  return [...barres.values()]
    .filter(({ from, to }) => from !== to)
    .sort((one, other) => one.fret - other.fret);
}

/** The open strings' letters, with low and high where two strings share one. */
function stringNames({ openStrings }: Tuning): string[] {
  const letters = openStrings.map((note) => note.replace(/\d/, ""));
  return letters.map((letter, string) => {
    if (letters.indexOf(letter) === letters.lastIndexOf(letter)) return letter;
    if (string === letters.indexOf(letter)) return `low ${letter}`;
    return string === letters.lastIndexOf(letter) ? `high ${letter}` : letter;
  });
}
