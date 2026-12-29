import { describe, expect, test } from "vitest";
import { chordShapes, listChords, type ChordShape } from "@/theory";
import { chordAnswers } from "../data/answer-table";
import { distanceUp, intervalSize, pitchOf } from "../data/counting-rules";
import { sampleShapes } from "../data/sample-shapes";
import {
  addedShapes,
  bassShapes,
  mutedShapes,
  shapesWithoutFifth,
} from "../data/shape-corrections";
import { heightOnString, noteOnString } from "../data/string-reader";
import { pickedUsualShapes, tiedUsualShapes } from "../data/usual-shapes";
import { findChord } from "./find-chord";

const frets = ({ strings }: ChordShape) =>
  strings.map(({ played }) => played?.fret ?? "x").join(" ");
const fingers = ({ strings }: ChordShape) =>
  strings.map(({ played }) => played?.finger ?? "-").join(" ");

/** One root for each of the 12 sounds, as the test data names them. */
const soundRoots = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

const everyChord = listChords().map((chord) => ({
  name: chord.name,
  chord,
  shapes: chordShapes(chord),
}));
const everySound = everyChord.filter(({ chord }) => soundRoots.includes(chord.root));

/** A chord under the name the test data uses, such as Eb5 for D#5. */
const soundName = (root: string, name: string) =>
  soundRoots.find((sound) => pitchOf(sound) === pitchOf(root))! + name.slice(root.length);

/** The shapes that match, as the test data lists them. */
function shapesThat(matches: (shape: ChordShape) => boolean): Record<string, string[]> {
  return Object.fromEntries(
    everySound
      .map(({ name, shapes }) => [name, shapes.filter(matches).map(frets).sort()] as const)
      .filter(([, found]) => found.length > 0),
  );
}
const sorted = (lists: Record<string, string[]>) =>
  Object.fromEntries(Object.entries(lists).map(([name, shapes]) => [name, [...shapes].sort()]));
const count = (lists: Record<string, string[]>) => Object.values(lists).flat().length;

/** Every played note of a shape, with the note the separate string reader finds there. */
const playedNotes = ({ strings }: ChordShape) =>
  strings.flatMap(({ played }, string) =>
    played ? [{ ...played, string, read: noteOnString(string, played.fret) }] : [],
  );

const lowestNote = (shape: ChordShape) =>
  playedNotes(shape).reduce((lowest, note) =>
    heightOnString(note.string, note.fret) < heightOnString(lowest.string, lowest.fret)
      ? note
      : lowest,
  );

/** How a chart writes a note: as the chord spells it, or simply where that is a double sharp or flat. */
function chartSpelling(root: string, interval: string): RegExp {
  const letters = "CDEFGAB";
  const { halfSteps, letters: steps } = intervalSize(interval);
  const letter = letters.charAt((letters.indexOf(root.charAt(0)) + steps) % 7);
  const raised = (distanceUp(letter, root).halfSteps + halfSteps + 6) % 12;
  const accidental = { 5: "b", 6: "", 7: "#" }[raised];
  return accidental === undefined ? /^[A-G][#b]?$/ : new RegExp(`^${letter}${accidental}$`);
}

describe("the whole set", () => {
  test("has 964 shapes, at least two per chord and none twice", () => {
    expect(everySound).toHaveLength(240);
    expect(everySound.flatMap(({ shapes }) => shapes)).toHaveLength(964);
    for (const { name, shapes } of everyChord) {
      expect(shapes.length, name).toBeGreaterThanOrEqual(2);
      expect(new Set(shapes.map(frets)).size, name).toBe(shapes.length);
    }
  });

  test("has the 25 added shapes and the 134 with low strings muted", () => {
    expect(count(addedShapes)).toBe(25);
    expect(count(mutedShapes)).toBe(134);
    for (const { name, chord, shapes } of everyChord) {
      const sound = soundName(chord.root, name);
      const wanted = [...(addedShapes[sound] ?? []), ...(mutedShapes[sound] ?? [])];
      expect(shapes.map(frets), name).toEqual(expect.arrayContaining(wanted));
    }
  });
});

describe("the lowest note", () => {
  test("is named on the 92 shapes where it isn't the root, and on no others", () => {
    expect(count(bassShapes)).toBe(92);
    expect(shapesThat(({ bassNote }) => bassNote !== undefined)).toEqual(sorted(bassShapes));
  });

  // The open D sounds below the A string's 7th fret.
  test("can be an open string above the first one played", () => {
    const shape = chordShapes(findChord("D9")).find((one) => frets(one) === "x 7 0 7 7 8");
    expect(shape).toBeDefined();
    expect(shape?.bassNote).toBeUndefined();
  });
});

describe("the usual shape", () => {
  test("is the picked one for 39 chords, under either name", () => {
    expect(Object.keys(pickedUsualShapes)).toHaveLength(39);
    const found = everyChord.flatMap(({ name, chord, shapes }) => {
      const wanted = pickedUsualShapes[soundName(chord.root, name)];
      return wanted ? [{ name, wanted, usual: frets(shapes[0]!) }] : [];
    });
    expect(found.length).toBeGreaterThan(39);
    for (const { name, wanted, usual } of found) expect(usual, name).toBe(wanted);
  });

  test.each(Object.entries(tiedUsualShapes))("of %s is %s", (name, wanted) => {
    expect(frets(chordShapes(findChord(name))[0]!)).toBe(wanted);
  });

  test("is otherwise the one nearest the nut with its root lowest", () => {
    for (const { name, chord, shapes } of everyChord) {
      if (soundName(chord.root, name) in pickedUsualShapes) continue;
      const rootLowest = shapes.filter((shape) => shape.bassNote === undefined);
      const nearest = Math.min(...rootLowest.map(({ lowestFret }) => lowestFret));
      expect(shapes[0]!.bassNote, name).toBeUndefined();
      expect(shapes[0]!.lowestFret, name).toBe(nearest);
    }
  });

  test("must be one of the chord's shapes", () => {
    const x = null;
    const shape = { frets: [x, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] } as const;
    const pick = { root: "C", type: "major", frets: [x, 3, 5, 5, 5, 3] } as const;
    expect(() =>
      chordShapes(findChord("C major"), {
        name: "Test",
        openStrings: ["E2", "A2", "D3", "G3", "B3", "E4"],
        chordShapes: [{ root: "C", type: "major", shapes: [shape] }],
        usualShapes: [pick],
      }),
    ).toThrow("C major");
  });
});

describe("every changed shape", () => {
  const openG = { "G major": ["3 2 0 0 0 3"] };
  const changes = [mutedShapes, addedShapes, openG].flatMap((lists) =>
    Object.entries(lists).flatMap(([name, shapes]) => shapes.map((shape) => `${name}: ${shape}`)),
  );

  test("says what was done and why, and no other shape does", () => {
    const marked = everySound.flatMap(({ name, shapes }) =>
      shapes.filter(({ change }) => change).map((shape) => `${name}: ${frets(shape)}`),
    );
    expect(marked.sort()).toEqual(changes.sort());
  });

  // Written out separately from the app's data.
  const handSet = [
    { name: "Cmaj7", shape: "x 3 2 0 0 0", held: "- 3 2 - - -" },
    { name: "Bm6", shape: "x 2 0 1 0 2", held: "- 2 - 1 - 3" },
    { name: "Dm7b5", shape: "x x 0 10 9 8", held: "- - - 3 2 1" },
    { name: "Ddim7", shape: "x x 0 10 9 7", held: "- - - 4 3 1" },
    { name: "Dmaj9", shape: "x x 0 9 7 9", held: "- - - 3 1 4" },
    { name: "C#aug", shape: "x 4 3 2 2 x", held: "- 3 2 1 1 -" },
    { name: "A5", shape: "x 0 2 2 x x", held: "- - 2 3 - -" },
    { name: "D5", shape: "x x 0 2 3 x", held: "- - - 1 3 -" },
  ];

  test.each(handSet)("$name $shape has its hand-set fingers", ({ name, shape, held }) => {
    const found = chordShapes(findChord(name)).find((one) => frets(one) === shape)!;
    expect(fingers(found)).toBe(held);
    expect(found.change).toContain("Fingers set by hand, to be checked on a guitar.");
  });

  test("the eight hand-set fingerings are the only ones marked for a check", () => {
    const marked = shapesThat(({ change }) => change?.includes("Fingers set by hand") ?? false);
    expect(marked).toEqual(Object.fromEntries(handSet.map(({ name, shape }) => [name, [shape]])));
  });

  test("open G keeps the fingers most players use", () => {
    expect(fingers(chordShapes(findChord("G major"))[0]!)).toBe("2 1 - - - 3");
  });
});

test.each(sampleShapes)("$chord has its shapes, in order", ({ chord, shapes }) => {
  const found = chordShapes(findChord(chord));
  expect(found.map((shape) => ({ frets: frets(shape), bass: shape.bassNote }))).toEqual(
    shapes.map(({ frets, bass }) => ({ frets, bass })),
  );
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

describe.each(everyChord)("$name", ({ name, chord, shapes }) => {
  const { notes } = chordAnswers.find(({ type }) => type === chord.type.symbol)!;

  test("shows one usual shape first, then the rest from the nut up, labelled ones last", () => {
    expect(shapes.map(({ isUsual }) => isUsual)).toEqual(shapes.map((_, place) => place === 0));
    const rest = shapes.slice(1);
    const labelled = rest.filter(({ bassNote }) => bassNote !== undefined);
    expect(rest.slice(rest.length - labelled.length)).toEqual(labelled);
    for (const group of [rest.slice(0, rest.length - labelled.length), labelled]) {
      const starts = group.map(({ lowestFret }) => lowestFret);
      expect(starts).toEqual([...starts].sort((one, other) => one - other));
    }
  });

  test.each(shapes.map((shape) => ({ frets: frets(shape), shape })))(
    "$frets plays the chord",
    ({ frets, shape }) => {
      const played = playedNotes(shape);

      for (const { note, interval, read, string } of played) {
        const { halfSteps } = intervalSize(interval);
        expect(distanceUp(chord.root, read).halfSteps, `string ${string}`).toBe(halfSteps);
        expect(note, `string ${string}`).toMatch(chartSpelling(chord.root, interval));
        expect(pitchOf(note), `string ${string}`).toBe(pitchOf(read));
      }

      const missing = notes
        .map(({ interval }) => interval)
        .filter((interval) => !played.some((note) => note.interval === interval));
      const listed = shapesWithoutFifth[soundName(chord.root, name)]?.includes(frets);
      expect(missing).toEqual(listed ? ["5"] : []);

      const lowest = lowestNote(shape);
      const rootIsLowest = pitchOf(lowest.read) === pitchOf(chord.root);
      expect(shape.bassNote).toBe(rootIsLowest ? undefined : lowest.note);
    },
  );

  // Two of the hand rules apply to chord shapes. No shape breaks either, so none is excepted.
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

test("86 shapes leave out a note", () => {
  expect(count(shapesWithoutFifth)).toBe(86);
});

test.each([
  { chord: "C major", frets: "x 3 5 5 5 3", barre: { fret: 3, finger: 1, from: 1, to: 5 } },
  { chord: "A minor", frets: "x 0 2 5 5 5", barre: { fret: 5, finger: 4, from: 3, to: 5 } },
  { chord: "Fsus2", frets: "1 3 3 x 1 3", barre: { fret: 1, finger: 1, from: 0, to: 4 } },
])("$chord $frets has a barre", ({ chord, frets: wanted, barre }) => {
  const shape = chordShapes(findChord(chord)).find((candidate) => frets(candidate) === wanted);
  expect(shape?.barres).toEqual([barre]);
});
