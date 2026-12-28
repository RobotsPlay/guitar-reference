import { describe, expect, test } from "vitest";
import { chordNotes, listChords } from "@/theory";
import { chordAnswers } from "../data/answer-table";
import { chordPages } from "../data/chord-pages";
import { distanceUp, intervalSize, pitchOf } from "../data/counting-rules";
import { findChord } from "./find-chord";

const namedChords = listChords().map((chord) => ({ name: chord.name, chord }));

test("every chord in the spec has a page, and no others", () => {
  expect(chordPages).toHaveLength(348);
  expect(namedChords.map(({ name }) => name).sort()).toEqual([...chordPages].sort());
});

describe("a chord's notes", () => {
  test.each(chordAnswers)("$chord matches its published notes", ({ chord: name, notes }) => {
    expect(chordNotes(findChord(name)).map(({ note, interval }) => ({ note, interval }))).toEqual(
      notes,
    );
  });

  test.each(namedChords)("$name is the right distances above its root", ({ chord }) => {
    const answer = chordAnswers.find(({ type }) => type === chord.type.symbol);
    if (!answer) throw new Error(`No published notes for the type ${chord.type.symbol}`);
    const notes = chordNotes(chord);

    expect(notes.map(({ interval }) => interval)).toEqual(
      answer.notes.map(({ interval }) => interval),
    );
    expect(notes[0]?.note).toBe(chord.root);
    for (const { note, interval } of notes) {
      expect(distanceUp(chord.root, note), `${interval} is ${note}`).toEqual(
        intervalSize(interval),
      );
    }
  });

  test.each([
    { name: "Cdim7", expected: ["C", "Eb", "Gb", "Bbb (A)"] },
    { name: "E7#9", expected: ["E", "G#", "B", "D", "F## (G)"] },
    { name: "D#7#9", expected: ["D#", "F## (G)", "A#", "C#", "E## (F#)"] },
    { name: "Gb7", expected: ["Gb", "Bb", "Db", "Fb"] },
    { name: "Cb major", expected: ["Cb", "Eb", "Gb"] },
    { name: "E#dim", expected: ["E#", "G#", "B"] },
  ])("$name gives a simple name for double sharps and flats only", ({ name, expected }) => {
    const shown = chordNotes(findChord(name)).map(({ note, simpleNote }) =>
      simpleNote ? `${note} (${simpleNote})` : note,
    );
    expect(shown).toEqual(expected);
  });

  test("every double sharp or flat has a simple name for the same pitch", () => {
    for (const { note, simpleNote } of listChords().flatMap(chordNotes)) {
      if (note.length < 3) {
        expect(simpleNote, note).toBeUndefined();
      } else {
        expect(simpleNote, note).toMatch(/^[A-G][#b]?$/);
        expect(pitchOf(simpleNote!), note).toBe(pitchOf(note));
      }
    }
  });
});
