import { describe, expect, test } from "vitest";
import { chordNotes, listChords } from "@/theory";
import { chordAnswers } from "../data/answer-table";

describe("a chord's notes", () => {
  test.each(chordAnswers)("$chord matches its published notes", ({ chord: name, notes }) => {
    const chord = listChords().find((candidate) => candidate.name === name);
    if (!chord) throw new Error(`${name} has no page`);

    expect(chordNotes(chord)).toEqual(notes);
  });
});
