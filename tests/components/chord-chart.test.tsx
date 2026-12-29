import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { ChordChart } from "@/components/chord-chart";
import { chordShapes, listChords, type ChordShape } from "@/theory";
import { chordAnswers } from "../data/answer-table";
import { distanceUp, intervalSize, pitchOf } from "../data/counting-rules";
import { noteOnString } from "../data/string-reader";
import { findChord } from "../theory/find-chord";
import {
  labels,
  readCaption,
  readDrawing,
  readLines,
  renderFigures,
  type Label,
} from "./read-chart";

type Drawing = ReturnType<typeof readDrawing>;

const render = (shape: ChordShape) => renderFigures(<ChordChart shape={shape} />)[0]!;

const chart = (chord: string, place: number) => render(chordShapes(findChord(chord))[place]!);

const stringNames = ["low E", "A", "D", "G", "B", "high E"];

/** Words for each printed label, written from the spec. */
const intervalWords: Record<string, string> = {
  R: "Root",
  "2": "second",
  b3: "flat third",
  "3": "third",
  "4": "fourth",
  b5: "flat fifth",
  "5": "fifth",
  "#5": "sharp fifth",
  "6": "sixth",
  bb7: "double flat seventh",
  b7: "flat seventh",
  "7": "seventh",
  "9": "ninth",
  "#9": "sharp ninth",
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

const everyChord = listChords().map((chord) => ({ name: chord.name, chord }));

test("every shape is drawn", () => {
  const drawn = everyChord.flatMap(({ chord }) => chordShapes(chord));
  // 964 shapes by sound, and again wherever a second name for the sound has a page.
  expect(drawn.length).toBeGreaterThan(964);
});

// Rendered once per chord and read under every label, because rendering is the slow part.
describe.each(everyChord)("$name's charts", ({ chord }) => {
  const answer = chordAnswers.find(({ type }) => type === chord.type.symbol)!;
  let charts: { where: string; label: Label; figure: Element; drawing: Drawing }[];

  beforeAll(() => {
    const shapes = chordShapes(chord);
    const figures = renderFigures(
      shapes.map((shape, place) => <ChordChart key={place} shape={shape} />),
    );
    expect(figures).toHaveLength(shapes.length);
    charts = figures.flatMap((figure, place) =>
      labels.map((label) => ({
        where: `chart ${place} under ${label}`,
        label,
        figure,
        drawing: readDrawing(figure, label),
      })),
    );
  });
  afterAll(() => {
    charts = [];
  });

  test("draw the chord's notes, with solid roots", () => {
    for (const { where, label, drawing } of charts) {
      expect(drawing.hiddenFromScreenReaders, where).toBe(true);
      expect(drawing.strings, where).toHaveLength(6);
      expect(drawing.rows, where).toBeGreaterThanOrEqual(4);

      drawing.strings.forEach(({ fret, root, label: printed }, string) => {
        if (fret === null) return;
        expect(fret, where).toBeLessThan(drawing.start + drawing.rows);
        const read = noteOnString(string, fret);
        const { halfSteps } = distanceUp(chord.root, read);
        const interval = answer.notes.find(
          (note) => intervalSize(note.interval).halfSteps === halfSteps,
        )?.interval;

        expect(interval, `${where}, string ${string} plays ${read}`).toBeDefined();
        expect(root, where).toBe(interval === "1");
        if (label === "intervals") expect(printed, where).toBe(interval === "1" ? "R" : interval);
        if (label === "notes") {
          expect(printed, where).toMatch(/^[A-G][#b]?$/);
          expect(pitchOf(printed!), where).toBe(pitchOf(read));
        }
        if (label === "fingers") expect(printed, where).toMatch(fret === 0 ? /^$/ : /^[1-4]$/);
      });
    }
  });

  test("say what they draw", () => {
    for (const { where, label, figure, drawing } of charts) {
      const barres = drawing.barres.map(({ fret, from, to }) => {
        const finger = label === "fingers" ? `, finger ${drawing.strings[from]!.label}` : "";
        return `Barre at fret ${fret}, ${stringNames[from]} string to ${stringNames[to]} string${finger}`;
      });
      const strings = drawing.strings.map(({ fret, label: printed }, string) => {
        const name = `${stringNames[string]} string`;
        if (fret === null) return `${name}, not played`;
        const place = fret === 0 ? "open" : `fret ${fret}`;
        if (!printed) return `${name}, ${place}`;
        const words = {
          fingers: `finger ${printed}`,
          notes: noteWords(printed),
          intervals: intervalWords[printed],
        }[label];
        return `${name}, ${place}, ${words}`;
      });
      expect(readLines(figure, label), where).toEqual([...barres, ...strings]);
    }
  });

  test("draw a barre wherever a finger number repeats", () => {
    for (const { where, drawing } of charts.filter(({ label }) => label === "fingers")) {
      const held = Map.groupBy(
        drawing.strings.flatMap(({ fret, label: finger }, string) =>
          fret ? [{ fret, finger, string }] : [],
        ),
        ({ finger }) => finger,
      );
      const repeated = [...held.values()]
        .filter((notes) => notes.length > 1)
        .map((notes) => ({
          fret: notes[0]!.fret,
          from: notes[0]!.string,
          to: notes.at(-1)!.string,
        }))
        .sort((one, other) => one.fret - other.fret);
      expect(drawing.barres, where).toEqual(repeated);
    }
  });
});
