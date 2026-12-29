import { describe, expect, test } from "vitest";
import { chordNotes, chordShapes, listChords, type ChordShape } from "@/theory";
import { pitchOf } from "../data/counting-rules";
import { sampleShapes } from "../data/sample-shapes";
import { noteOnString } from "../data/string-reader";
import { findChord } from "./find-chord";

const frets = ({ strings }: ChordShape) =>
  strings.map(({ played }) => played?.fret ?? "x").join(" ");
const fingers = ({ strings }: ChordShape) =>
  strings.map(({ played }) => played?.finger ?? "-").join(" ");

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

  test("open G is played with fingers 2, 1 and 3", () => {
    expect(fingers(chordShapes(findChord("G major"))[0]!)).toBe("2 1 - - - 3");
  });
});

test("a chord without shapes yet has none", () => {
  expect(chordShapes(findChord("Bbmaj9"))).toEqual([]);
});

test("the same sound under another name has the same shapes, spelled its own way", () => {
  const common = chordShapes(findChord("Cdim7"));
  const unusual = chordShapes(findChord("B#dim7"));
  expect(unusual.map(frets)).toEqual(common.map(frets));
  expect(common.at(-1)?.bassNote).toBe("Eb");
  expect(unusual.at(-1)?.bassNote).toBe("D#");
});

test("strings are named low to high", () => {
  const [shape] = chordShapes(findChord("C major"));
  expect(shape?.strings.map(({ name }) => name)).toEqual(["low E", "A", "D", "G", "B", "high E"]);
});

describe.each(chordsWithShapes)("$name", ({ chord, shapes }) => {
  const notes = chordNotes(chord);

  test.each(shapes.map((shape) => ({ frets: frets(shape), shape })))(
    "$frets plays the chord",
    ({ shape }) => {
      const played = playedNotes(shape);

      for (const { note, interval, read, string } of played) {
        expect(pitchOf(note), `string ${string}`).toBe(pitchOf(read));
        const chordNote = notes.find((candidate) => candidate.interval === interval);
        expect(note, `string ${string}`).toBe(chordNote?.simpleNote ?? chordNote?.note);
      }
      const pitches = new Set(played.map(({ read }) => pitchOf(read)));
      expect(pitches).toEqual(new Set(notes.map(({ note }) => pitchOf(note))));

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

      // One finger on several strings is a barre from the first of them to the last.
      const byFinger = Map.groupBy(fretted, ({ finger }) => finger);
      const expected = [...byFinger.values()]
        .filter((held) => held.length > 1)
        .map((held) => ({
          finger: held[0]!.finger,
          fret: held[0]!.fret,
          from: held[0]!.string,
          to: held.at(-1)!.string,
        }))
        .sort((one, other) => one.fret - other.fret);
      expect(shape.barres).toEqual(expected);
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
