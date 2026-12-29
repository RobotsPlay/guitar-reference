import { describe, expect, test } from "vitest";
import { ChordChart } from "@/components/chord-chart";
import { chordShapes, listChords, type ChordShape } from "@/theory";
import { chordAnswers } from "../data/answer-table";
import { distanceUp, intervalSize, pitchOf } from "../data/counting-rules";
import { noteOnString } from "../data/string-reader";
import { findChord } from "../theory/find-chord";
import { labels, readCaption, readDrawing, readLines, renderFigures } from "./read-chart";

const render = (shape: ChordShape, isUsual = false) =>
  renderFigures(<ChordChart shape={shape} isUsual={isUsual} />)[0]!;

const chart = (chord: string, place: number) =>
  render(chordShapes(findChord(chord))[place]!, place === 0);

const stringNames = ["low E", "A", "D", "G", "B", "high E"];

/** Words for each printed label, written from the spec. */
const intervalWords: Record<string, string> = {
  R: "Root",
  "2": "second",
  b3: "flat third",
  "3": "third",
  b5: "flat fifth",
  "5": "fifth",
  bb7: "double flat seventh",
};
const noteWords = (note: string) => note.replace(/#$/, " sharp").replace(/(?<=^[A-G])b$/, " flat");

describe("the hidden text", () => {
  test("follows the label", () => {
    const openC = chart("C major", 0);
    expect(readLines(openC, "fingers")).toEqual([
      "low E string, not played",
      "A string, fret 3, finger 3",
      "D string, fret 2, finger 2",
      "G string, open",
      "B string, fret 1, finger 1",
      "high E string, open",
    ]);
    expect(readLines(openC, "notes")).toEqual([
      "low E string, not played",
      "A string, fret 3, C",
      "D string, fret 2, E",
      "G string, open, G",
      "B string, fret 1, C",
      "high E string, open, E",
    ]);
    expect(readLines(openC, "intervals")).toEqual([
      "low E string, not played",
      "A string, fret 3, Root",
      "D string, fret 2, third",
      "G string, open, fifth",
      "B string, fret 1, Root",
      "high E string, open, third",
    ]);
  });

  test("starts with the barre, naming its finger only under Fingers", () => {
    const barreC = chart("C major", 1);
    expect(readLines(barreC, "fingers")[0]).toBe(
      "Barre at fret 3, A string to high E string, finger 1",
    );
    expect(readLines(barreC, "notes")[0]).toBe("Barre at fret 3, A string to high E string");
    expect(readLines(barreC, "intervals")[0]).toBe("Barre at fret 3, A string to high E string");
  });

  test("reads two barres from the lowest fret up", () => {
    const [barreC] = chordShapes(findChord("C major")).slice(1);
    const twoBarres = {
      ...barreC!,
      barres: [
        { fret: 3, finger: 1, from: 1, to: 5 },
        { fret: 5, finger: 3, from: 2, to: 4 },
      ],
    } satisfies ChordShape;
    expect(readLines(render(twoBarres), "fingers").slice(0, 2)).toEqual([
      "Barre at fret 3, A string to high E string, finger 1",
      "Barre at fret 5, D string to B string, finger 3",
    ]);
  });
});

describe("the caption", () => {
  test.each([
    { chord: "C major", place: 0, shown: ["Usual shape"], spoken: "Usual shape" },
    { chord: "C major", place: 1, shown: ["From fret 3"], spoken: "From fret 3" },
    {
      chord: "C major",
      place: 3,
      shown: ["G in the bass", "From fret 5"],
      spoken: "G in the bass, From fret 5",
    },
    {
      chord: "Cdim7",
      place: 3,
      shown: ["Eb in the bass", "From fret 1"],
      spoken: "E flat in the bass, From fret 1",
    },
    // Open strings don't change it.
    { chord: "A minor", place: 3, shown: ["From fret 7"], spoken: "From fret 7" },
  ])("of $chord's chart $place is $spoken", ({ chord, place, shown, spoken }) => {
    expect(readCaption(chart(chord, place))).toEqual({ namesTheChart: true, shown, spoken });
  });
});

describe("the drawing", () => {
  test("shows the simple name for a double flat", () => {
    const { strings } = readDrawing(chart("Cdim7", 0), "notes");
    expect(strings.map(({ label }) => label)).toEqual([undefined, "C", "Gb", "A", "Eb", "Gb"]);
  });

  test.each([
    { chord: "D major", place: 0, start: 1 },
    { chord: "C major", place: 1, start: 3 },
    { chord: "D major", place: 3, start: 10 },
    { chord: "A minor", place: 3, start: 7 },
  ])("of $chord's chart $place starts at fret $start", ({ chord, place, start }) => {
    expect(readDrawing(chart(chord, place), "fingers").start).toBe(start);
  });

  test("prints no finger for an open string", () => {
    const { strings } = readDrawing(chart("E minor", 0), "fingers");
    expect(strings.map(({ label }) => label)).toEqual(["", "2", "3", "", "", ""]);
  });
});

const everyChart = listChords().flatMap((chord) =>
  chordShapes(chord).flatMap((shape, place) =>
    labels.map((label) => ({ name: chord.name, chord, shape, place, label })),
  ),
);

test("every sample chart is read, under all three labels", () => {
  // 33 shapes, plus Cdim7's four again for B#dim7.
  expect(everyChart).toHaveLength(37 * 3);
});

describe.each(everyChart)("$name chart $place under $label", ({ chord, shape, place, label }) => {
  const figure = render(shape, place === 0);
  const drawing = readDrawing(figure, label);
  const answer = chordAnswers.find(({ type }) => type === chord.type.symbol)!;

  test("draws the chord's notes, with solid roots", () => {
    expect(drawing.hiddenFromScreenReaders).toBe(true);
    expect(drawing.strings).toHaveLength(6);
    expect(drawing.rows).toBeGreaterThanOrEqual(4);

    drawing.strings.forEach(({ fret, root, label: printed }, string) => {
      if (fret === null) return;
      expect(fret).toBeLessThan(drawing.start + drawing.rows);
      const read = noteOnString(string, fret);
      const { halfSteps } = distanceUp(chord.root, read);
      const interval = answer.notes.find(
        (note) => intervalSize(note.interval).halfSteps === halfSteps,
      )?.interval;

      expect(interval, `string ${string} plays ${read}`).toBeDefined();
      expect(root).toBe(interval === "1");
      if (label === "intervals") expect(printed).toBe(interval === "1" ? "R" : interval);
      if (label === "notes") {
        expect(printed).toMatch(/^[A-G][#b]?$/);
        expect(pitchOf(printed!)).toBe(pitchOf(read));
      }
      if (label === "fingers") expect(printed).toMatch(fret === 0 ? /^$/ : /^[1-4]$/);
    });
  });

  test("says what it draws", () => {
    const barres = drawing.barres.map(({ fret, from, to }) => {
      const finger = label === "fingers" ? `, finger ${drawing.strings[from]!.label}` : "";
      return `Barre at fret ${fret}, ${stringNames[from]} string to ${stringNames[to]} string${finger}`;
    });
    const strings = drawing.strings.map(({ fret, label: printed }, string) => {
      const name = `${stringNames[string]} string`;
      if (fret === null) return `${name}, not played`;
      const position = fret === 0 ? "open" : `fret ${fret}`;
      if (!printed) return `${name}, ${position}`;
      const words = {
        fingers: `finger ${printed}`,
        notes: noteWords(printed),
        intervals: intervalWords[printed],
      }[label];
      return `${name}, ${position}, ${words}`;
    });
    expect(readLines(figure, label)).toEqual([...barres, ...strings]);
  });

  test("draws a barre wherever a finger number repeats", () => {
    if (label !== "fingers") return;
    const held = Map.groupBy(
      drawing.strings.flatMap(({ fret, label: finger }, string) =>
        fret ? [{ fret, finger, string }] : [],
      ),
      ({ finger }) => finger,
    );
    const repeated = [...held.values()].filter((notes) => notes.length > 1);
    expect(drawing.barres).toEqual(
      repeated.map((notes) => ({
        fret: notes[0]!.fret,
        from: notes[0]!.string,
        to: notes.at(-1)!.string,
      })),
    );
  });
});
