import { chordTypes, type ChordTypeId } from "./chord-types";
import { noteAbove, type Interval } from "./intervals";

export interface Chord {
  root: string;
  type: ChordTypeId;
  name: string;
  /** How the chord's type is written in a page address. */
  typeAddressPart: string;
}

export interface ChordNote {
  note: string;
  interval: Interval;
}

function chord(root: string, type: ChordTypeId): Chord {
  const { name, addressPart } = chordTypes[type];
  return { root, type, name: `${root} ${name}`, typeAddressPart: addressPart };
}

const chords: readonly Chord[] = [chord("C", "major")];

/** Every chord that has a page. */
export function listChords(): readonly Chord[] {
  return chords;
}

/** The chord's notes from the root up, each with its interval. */
export function chordNotes({ root, type }: Chord): ChordNote[] {
  return chordTypes[type].intervals.map((interval) => ({
    note: noteAbove(root, interval),
    interval,
  }));
}
