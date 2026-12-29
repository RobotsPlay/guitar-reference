import { expect, test } from "vitest";
import { heightOnString, noteOnString } from "../data/string-reader";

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

test.each([
  { one: "low E string, fret 5", string: 0, fret: 5, other: "open A string", otherString: 1 },
  { one: "A string, fret 5", string: 1, fret: 5, other: "open D string", otherString: 2 },
  { one: "D string, fret 5", string: 2, fret: 5, other: "open G string", otherString: 3 },
  { one: "G string, fret 4", string: 3, fret: 4, other: "open B string", otherString: 4 },
  { one: "B string, fret 5", string: 4, fret: 5, other: "open high E string", otherString: 5 },
])("the $one sounds the same as the $other", ({ string, fret, otherString }) => {
  expect(heightOnString(string, fret)).toBe(heightOnString(otherString, 0));
});
