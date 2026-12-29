import { describe, expect, test } from "vitest";
import { chordShapes, listChords, type ChordShape } from "@/theory";
import { chordAnswers } from "../data/answer-table";
import { distanceUp, intervalSize, pitchOf } from "../data/counting-rules";
import { sampleShapes } from "../data/sample-shapes";
import { noteOnString } from "../data/string-reader";
import { findChord } from "./find-chord";

const frets = ({ strings }: ChordShape) =>
  strings.map(({ played }) => played?.fret ?? "x").join(" ");
const fingers = ({ strings }: ChordShape) =>
  strings.map(({ played }) => played?.finger ?? "-").join(" ");

/** The sample notes that charts show by a simple name: Bbb as A. */
const simplified = ["Cdim7 bb7"];

const chordsWithShapes = listChords()
  .map((chord) => ({ name: chord.name, chord, shapes: chordShapes(chord) }))
  .filter(({ shapes }) => shapes.length > 0);

/** Every played note of a shape, with the note the separate string reader finds there. */
const playedNotes = ({ strings }: ChordShape) =>
  strings.flatMap(({ played }, string) =>
    played ? [{ ...played, string, read: noteOnString(string, played.fret) }] : [],
  );

describe("the sample chords", () => {
  test.each(sampleShapes)("$chord has its shapes, in order", ({ chord, shapes }) => {
    const found = chordShapes(findChord(chord));
    expect(found.map((shape) => ({ frets: frets(shape), bass: shape.bassNote }))).toEqual(
      shapes.map(({ frets, bass }) => ({ frets, bass })),
    );
  });

  test("there are 33 shapes", () => {
    const shapes = sampleShapes.flatMap(({ chord }) => chordShapes(findChord(chord)));
    expect(shapes).toHaveLength(33);
  });

  test("exactly one shape is the usual one, and it comes first", () => {
    for (const { chord } of sampleShapes) {
      const [first, ...rest] = chordShapes(findChord(chord)).map(({ isUsual }) => isUsual);
      expect(first, chord).toBe(true);
      expect(rest, chord).not.toContain(true);
    }
  });

  test("open G is played with fingers 2, 1 and 3", () => {
    expect(fingers(chordShapes(findChord("G major"))[0]!)).toBe("2 1 - - - 3");
  });
});

test("a chord without shapes yet has none", () => {
  expect(chordShapes(findChord("Bbmaj9"))).toEqual([]);
});

test("the same sound under another name has the same shapes, spelled its own way", () => {
  const cdim7 = sampleShapes.find(({ chord }) => chord === "Cdim7")!.shapes;
  const unusual = chordShapes(findChord("B#dim7"));
  expect(unusual.map(frets)).toEqual(cdim7.map(({ frets }) => frets));
  expect(unusual.at(-1)?.bassNote).toBe("D#");
});

test("strings are named low to high", () => {
  const [shape] = chordShapes(findChord("C major"));
  expect(shape?.strings.map(({ name }) => name)).toEqual(["low E", "A", "D", "G", "B", "high E"]);
});

describe.each(chordsWithShapes)("$name", ({ chord, shapes }) => {
  const { notes } = chordAnswers.find(({ type }) => type === chord.type.symbol)!;

  test.each(shapes.map((shape) => ({ frets: frets(shape), shape })))(
    "$frets plays the chord",
    ({ shape }) => {
      const played = playedNotes(shape);

      for (const { note, interval, read, string } of played) {
        const { halfSteps, letters } = intervalSize(interval);
        expect(distanceUp(chord.root, read).halfSteps, `string ${string}`).toBe(halfSteps);
        expect(pitchOf(note), `string ${string}`).toBe(pitchOf(read));
        // Spelled for the chord, or simply when that would be a double sharp or flat.
        if (!simplified.includes(`${chord.name} ${interval}`)) {
          expect(distanceUp(chord.root, note).letters, `string ${string}`).toBe(letters);
        }
        expect(note, `string ${string}`).toMatch(/^[A-G][#b]?$/);
      }
      expect(new Set(played.map(({ interval }) => interval))).toEqual(
        new Set(notes.map(({ interval }) => interval)),
      );

      const lowest = played[0]!;
      if (pitchOf(lowest.read) === pitchOf(chord.root)) {
        expect(shape.bassNote).toBeUndefined();
      } else {
        expect(shape.bassNote).toBe(lowest.note);
      }
    },
  );

  test.each(shapes.map((shape) => ({ frets: frets(shape), shape })))(
    "$frets can be fingered",
    ({ shape }) => {
      const fretted = playedNotes(shape).filter(({ fret }) => fret > 0);
      for (const { fret, finger } of playedNotes(shape)) {
        expect(finger === undefined).toBe(fret === 0);
      }
      for (const one of fretted) {
        for (const other of fretted) {
          if (one.finger === other.finger) expect(one.fret).toBe(other.fret);
          if (one.fret > other.fret) expect(one.finger).toBeGreaterThan(other.finger!);
        }
      }
      expect(shape.lowestFret).toBe(Math.min(...fretted.map(({ fret }) => fret)));
    },
  );
});

test.each([
  { chord: "C major", frets: "x 3 5 5 5 3", barre: { fret: 3, finger: 1, from: 1, to: 5 } },
  { chord: "A minor", frets: "x 0 2 5 5 5", barre: { fret: 5, finger: 4, from: 3, to: 5 } },
  { chord: "Fsus2", frets: "1 3 3 x 1 3", barre: { fret: 1, finger: 1, from: 0, to: 4 } },
])("$chord $frets has a barre", ({ chord, frets: wanted, barre }) => {
  const shape = chordShapes(findChord(chord)).find((candidate) => frets(candidate) === wanted);
  expect(shape?.barres).toEqual([barre]);
});
