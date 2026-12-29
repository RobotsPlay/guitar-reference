import { describe, expect, test } from "vitest";
import {
  keyScales,
  listKeys,
  listScales,
  scaleKey,
  scaleNotes,
  type Mention,
  type Scale,
} from "@/theory";
import { keyAnswers } from "../data/answer-table";
import { distanceUp, intervalSize, pitchOf } from "../data/counting-rules";
import { findKey } from "./find-key";
import { findScale } from "./find-scale";

const shown = ({ item, usual }: Mention<{ name: string }>) =>
  usual ? `${item.name} (${usual.name})` : item.name;

const publishedNotes = (keyName: string) => keyAnswers.find(({ key }) => key === keyName)!.notes;

/** How far each mode's parent key sits above the mode's root. */
const parentKeys: Record<string, string> = {
  Dorian: "b7",
  Phrygian: "b6",
  Lydian: "5",
  Mixolydian: "4",
  Locrian: "b2",
};

describe("a key's scales", () => {
  test("C major groups its modes together", () => {
    const { onSameRoot, modes } = keyScales(findKey("C major"));
    expect(onSameRoot.map(shown)).toEqual(["C major", "C major pentatonic"]);
    expect(modes.map(shown)).toEqual([
      "D Dorian",
      "E Phrygian",
      "F Lydian",
      "G Mixolydian",
      "B Locrian",
    ]);
  });

  test("C# minor lists only its own spelling, and has no modes", () => {
    const { onSameRoot, modes } = keyScales(findKey("C# minor"));
    expect(onSameRoot.map(shown)).toEqual([
      "C# natural minor",
      "C# minor pentatonic",
      "C# blues",
      "C# harmonic minor",
      "C# melodic minor",
    ]);
    expect(modes).toEqual([]);
  });

  test("a major key's modes start on its own notes and share them all", () => {
    for (const key of listKeys().filter(({ mode }) => mode === "major")) {
      const notes = publishedNotes(key.name);
      const { modes } = keyScales(key);
      expect(modes.map(({ item }) => item.root)).toEqual([1, 2, 3, 4, 6].map((at) => notes[at]));
      for (const { item } of modes) {
        const spelled = scaleNotes(item).map(({ note }) => note);
        expect(spelled.sort(), item.name).toEqual([...notes].sort());
      }
    }
  });

  test("seven scales whose names have no page also give the usual one", () => {
    const both = listKeys().flatMap((key) => {
      const { onSameRoot, modes } = keyScales(key);
      return [...onSameRoot, ...modes].filter(({ usual }) => usual).map(shown);
    });
    expect(both.sort()).toEqual(
      [
        "Cb major (B major)",
        "Cb major pentatonic (B major pentatonic)",
        "Cb Lydian (B Lydian)",
        "Fb Lydian (E Lydian)",
        "E# Phrygian (F Phrygian)",
        "E# Locrian (F Locrian)",
        "B# Locrian (C Locrian)",
      ].sort(),
    );
  });
});

describe("a scale's key", () => {
  test.each([
    ["D Dorian", "C major"],
    ["F# Lydian", "C# major"],
    ["Db Dorian", "Cb major"],
    ["C major pentatonic", "C major"],
    ["A blues", "A minor"],
    ["G# melodic minor", "G# minor"],
    ["Db natural minor", "Db minor (C# minor)"],
    ["Db Phrygian", "Bbb major (A major)"],
  ])("%s is in %s", (scale, key) => {
    expect(shown(scaleKey(findScale(scale)).key)).toBe(key);
  });

  test.each(listScales().map((scale) => ({ name: scale.name, scale })))(
    "$name leads to a key with its notes, or the one on its root",
    ({ scale }) => {
      const { key, sharesNotes } = scaleKey(scale);
      const page = key.usual ?? key.item;
      const notes = scaleNotes(scale);
      const parent = parentKeys[scale.type.name];

      expect(listKeys().map(({ name }) => name)).toContain(page.name);
      expect(page.mode).toBe(key.item.mode);
      expect(pitchOf(page.root)).toBe(pitchOf(key.item.root));
      expect(sharesNotes).toBe(parent !== undefined);
      if (parent) {
        expect(key.item.mode).toBe("major");
        expect(distanceUp(scale.root, key.item.root)).toEqual(intervalSize(parent));
        const pitches = (names: string[]) => names.map(pitchOf).sort();
        expect(pitches(notes.map(({ note }) => note))).toEqual(pitches(publishedNotes(page.name)));
      } else {
        const third = notes.find(({ interval }) => interval.endsWith("3"))!.interval;
        expect(key.item.mode).toBe(third === "3" ? "major" : "minor");
        expect(key.item.root).toBe(scale.root);
      }
    },
  );

  test("31 scales give both names for their key", () => {
    expect(listScales().filter((scale) => scaleKey(scale).key.usual)).toHaveLength(31);
  });

  test("a key lists exactly the scales that name it", () => {
    const listed = (key: ReturnType<typeof findKey>) => {
      const { onSameRoot, modes } = keyScales(key);
      return [...onSameRoot, ...modes]
        .filter(({ usual }) => !usual)
        .map(({ item }: Mention<Scale>) => item.name);
    };
    for (const key of listKeys()) {
      const naming = listScales().filter((scale) => {
        const { item } = scaleKey(scale).key;
        return item.name === key.name;
      });
      expect(listed(key).sort(), key.name).toEqual(naming.map(({ name }) => name).sort());
    }
  });
});
