import { describe, expect, test } from "vitest";
import { chordNotes, keyChords, listChords, listKeys, type KeyChord } from "@/theory";
import { keyAnswers } from "../data/answer-table";
import { distanceUp, pitchOf } from "../data/counting-rules";
import { findKey } from "./find-key";

const named = (chords: KeyChord[]) =>
  chords.map(({ numeral, chord: { item, usual } }) =>
    [numeral, item.shortName, ...(usual ? [`(${usual.shortName})`] : [])].join(" "),
  );

const publishedNotes = (keyName: string) => keyAnswers.find(({ key }) => key === keyName)!.notes;

/** Every other note of the key, starting from one of them. */
const stack = (notes: string[], from: number, size: number) =>
  Array.from({ length: size }, (_, step) => notes[(from + 2 * step) % 7]);

const spelled = ({ chord }: KeyChord) => chordNotes(chord.item).map(({ note }) => note);

const namedKeys = listKeys().map((key) => ({ name: key.name, key }));

describe("a key's chords", () => {
  test("C major", () => {
    const { triads, sevenths, fromHarmonicMinor } = keyChords(findKey("C major"));
    expect(named(triads)).toEqual(["I C", "ii Dm", "iii Em", "IV F", "V G", "vi Am", "vii° Bdim"]);
    expect(named(sevenths)).toEqual([
      "Imaj7 Cmaj7",
      "ii7 Dm7",
      "iii7 Em7",
      "IVmaj7 Fmaj7",
      "V7 G7",
      "vi7 Am7",
      "viiø7 Bm7b5",
    ]);
    expect(fromHarmonicMinor).toEqual([]);
  });

  test("A minor", () => {
    const { triads, sevenths, fromHarmonicMinor } = keyChords(findKey("A minor"));
    expect(named(triads)).toEqual(["i Am", "ii° Bdim", "III C", "iv Dm", "v Em", "VI F", "VII G"]);
    expect(named(sevenths)).toEqual([
      "i7 Am7",
      "iiø7 Bm7b5",
      "IIImaj7 Cmaj7",
      "iv7 Dm7",
      "v7 Em7",
      "VImaj7 Fmaj7",
      "VII7 G7",
    ]);
    expect(named(fromHarmonicMinor)).toEqual(["V E", "V7 E7", "vii° G#dim", "vii°7 G#dim7"]);
  });

  test.each(namedKeys)("$name stacks its own notes in thirds", ({ name, key }) => {
    const notes = publishedNotes(name);
    const { triads, sevenths } = keyChords(key);
    expect(triads.map(spelled)).toEqual(notes.map((_, degree) => stack(notes, degree, 3)));
    expect(sevenths.map(spelled)).toEqual(notes.map((_, degree) => stack(notes, degree, 4)));
  });

  test.each(namedKeys)("$name takes chords from harmonic minor only if minor", ({ name, key }) => {
    const { fromHarmonicMinor } = keyChords(key);
    if (key.mode === "major") return expect(fromHarmonicMinor).toEqual([]);

    const notes = publishedNotes(name);
    const raisedSeventh = spelled(fromHarmonicMinor[2]!)[0]!;
    // Half a step below the root, on the letter before it.
    expect(distanceUp(raisedSeventh, key.root)).toEqual({ halfSteps: 1, letters: 1 });
    const harmonic = [...notes.slice(0, 6), raisedSeventh];
    expect(fromHarmonicMinor.map(spelled)).toEqual([
      stack(harmonic, 4, 3),
      stack(harmonic, 4, 4),
      stack(harmonic, 6, 3),
      stack(harmonic, 6, 4),
    ]);
  });

  test("a chord whose name has no page also gives the usual one", () => {
    const both = listKeys().flatMap((key) => {
      const { triads, sevenths, fromHarmonicMinor } = keyChords(key);
      return [...triads, ...sevenths, ...fromHarmonicMinor]
        .filter(({ chord }) => chord.usual)
        .map(({ chord }) => `${key.name}: ${chord.item.shortName} (${chord.usual!.shortName})`);
    });
    expect(both.sort()).toEqual(
      [
        "C# major: E#m (Fm)",
        "C# major: E#m7 (Fm7)",
        "Cb major: Fb (E)",
        "Cb major: Fbmaj7 (Emaj7)",
        "Ab minor: Fb (E)",
        "Ab minor: Fbmaj7 (Emaj7)",
        "D# minor: C##dim (Ddim)",
        "D# minor: C##dim7 (Ddim7)",
        "G# minor: F##dim (Gdim)",
        "G# minor: F##dim7 (Gdim7)",
        "A# minor: E#m (Fm)",
        "A# minor: E#m7 (Fm7)",
        "A# minor: E# (F)",
        "A# minor: E#7 (F7)",
        "A# minor: G##dim (Adim)",
        "A# minor: G##dim7 (Adim7)",
      ].sort(),
    );
  });

  test("every chord leads to a page for the same chord", () => {
    for (const key of listKeys()) {
      const { triads, sevenths, fromHarmonicMinor } = keyChords(key);
      for (const { chord } of [...triads, ...sevenths, ...fromHarmonicMinor]) {
        const page = chord.usual ?? chord.item;
        expect(listChords().map(({ name }) => name)).toContain(page.name);
        expect(page.type).toBe(chord.item.type);
        expect(pitchOf(page.root)).toBe(pitchOf(chord.item.root));
      }
    }
  });
});
