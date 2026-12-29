import { expect, test } from "vitest";
import { noteOnString } from "../data/string-reader";

// Places on the neck every guitarist knows, written by hand.
test.each([
  { where: "open low E string", string: 0, fret: 0, note: "E" },
  { where: "low E string, fret 3", string: 0, fret: 3, note: "G" },
  { where: "A string, fret 3", string: 1, fret: 3, note: "C" },
  { where: "D string, fret 2", string: 2, fret: 2, note: "E" },
  { where: "open G string", string: 3, fret: 0, note: "G" },
  { where: "G string, fret 4, which tunes the B string", string: 3, fret: 4, note: "B" },
  { where: "B string, fret 1", string: 4, fret: 1, note: "C" },
  { where: "high E string, fret 2", string: 5, fret: 2, note: "F#" },
  { where: "A string, fret 12", string: 1, fret: 12, note: "A" },
])("the $where is $note", ({ string, fret, note }) => {
  expect(noteOnString(string, fret)).toBe(note);
});
