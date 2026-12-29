import { describe, expect, test } from "vitest";
import { listScales, scaleNotes } from "@/theory";
import { scaleAnswers } from "../data/answer-table";
import { distanceUp, intervalSize, pitchOf } from "../data/counting-rules";
import { scalePages } from "../data/scale-pages";
import { findScale } from "./find-scale";

const namedScales = listScales().map((scale) => ({ name: scale.name, scale }));

test("every scale in the spec has a page, in the picker's order, and no others", () => {
  expect(scalePages).toHaveLength(204);
  expect(namedScales.map(({ name }) => name)).toEqual(scalePages);
});

describe("a scale's notes", () => {
  test.each(scaleAnswers)("$scale matches its published notes", ({ scale: name, notes }) => {
    expect(scaleNotes(findScale(name)).map(({ note, interval }) => ({ note, interval }))).toEqual(
      notes,
    );
  });

  test.each(namedScales)("$name is the right distances above its root", ({ scale }) => {
    const answer = scaleAnswers.find(({ type }) => type === scale.type.name);
    if (!answer) throw new Error(`No published notes for the type ${scale.type.name}`);
    const notes = scaleNotes(scale);

    expect(notes.map(({ interval }) => interval)).toEqual(
      answer.notes.map(({ interval }) => interval),
    );
    expect(notes[0]?.note).toBe(scale.root);
    for (const { note, interval } of notes) {
      expect(distanceUp(scale.root, note), `${interval} is ${note}`).toEqual(
        intervalSize(interval),
      );
    }
  });

  test.each([
    { name: "Eb Locrian", expected: ["Eb", "Fb", "Gb", "Ab", "Bbb (A)", "Cb", "Db"] },
    { name: "G# harmonic minor", expected: ["G#", "A#", "B", "C#", "D#", "E", "F## (G)"] },
    { name: "Gb major", expected: ["Gb", "Ab", "Bb", "Cb", "Db", "Eb", "F"] },
  ])("$name gives a simple name for double sharps and flats only", ({ name, expected }) => {
    const shown = scaleNotes(findScale(name)).map(({ note, simpleNote }) =>
      simpleNote ? `${note} (${simpleNote})` : note,
    );
    expect(shown).toEqual(expected);
  });

  test("every double sharp or flat has a simple name for the same pitch", () => {
    for (const { note, simpleNote } of listScales().flatMap(scaleNotes)) {
      if (note.length < 3) {
        expect(simpleNote, note).toBeUndefined();
      } else {
        expect(simpleNote, note).toMatch(/^[A-G][#b]?$/);
        expect(pitchOf(simpleNote!), note).toBe(pitchOf(note));
      }
    }
  });
});

test("only melodic minor scales say how they are played", () => {
  const withHowPlayed = namedScales.filter(({ scale }) => scale.type.howPlayed);

  expect(withHowPlayed).toHaveLength(17);
  for (const { name, scale } of withHowPlayed) {
    expect(name).toMatch(/ melodic minor$/);
    expect(scale.type.howPlayed).toBe(
      "Played the same going up and down. In classical music, it comes down as natural minor.",
    );
  }
});
