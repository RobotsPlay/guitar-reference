import { pitchOf } from "./counting-rules";

/**
 * Turns a string and fret into a note, by walking up from the open string. Written by hand,
 * apart from the app and without Tonal. Strings count from 0, the low E.
 */
const openStrings = ["E", "A", "D", "G", "B", "E"];
const pitchNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export function noteOnString(string: number, fret: number): string {
  const open = openStrings[string];
  if (!open || !Number.isInteger(fret) || fret < 0) {
    throw new Error(`No fret ${fret} on string ${string}`);
  }
  return pitchNames[(pitchOf(open) + fret) % 12]!;
}

/** Half steps from the open low E string up to each open string. */
const openHeights = [0, 5, 10, 15, 19, 24];

/** How high a string and fret sounds, in half steps above the open low E string. */
export function heightOnString(string: number, fret: number): number {
  return openHeights[string]! + fret;
}
