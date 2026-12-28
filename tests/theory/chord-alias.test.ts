import { describe, expect, test } from "vitest";
import { chordAlias, listChords } from "@/theory";
import { pitchOf } from "../data/counting-rules";
import { findChord } from "./find-chord";

describe("a chord's alias", () => {
  test.each([
    ["C#m7", "Dbm7"],
    ["D# major", "Eb major"],
    ["F#maj7", "Gbmaj7"],
    ["G#7#9", "Ab7#9"],
    ["A#5", "Bb5"],
    ["B major", "Cb major"],
    ["Bmaj7", "Cbmaj7"],
  ])("%s and %s name each other", (one, other) => {
    expect(chordAlias(findChord(one))?.name).toBe(other);
    expect(chordAlias(findChord(other))?.name).toBe(one);
  });

  test.each([
    ["E#dim", "Fdim"],
    ["E#m7b5", "Fm7b5"],
    ["E#dim7", "Fdim7"],
    ["B#dim", "Cdim"],
    ["B#m7b5", "Cm7b5"],
    ["B#dim7", "Cdim7"],
  ])("%s names %s, but not the reverse", (unusual, common) => {
    expect(chordAlias(findChord(unusual))?.name).toBe(common);
    expect(chordAlias(findChord(common))).toBeUndefined();
  });

  test.each(["C major", "Bm7", "E7"])("%s has none", (name) => {
    expect(chordAlias(findChord(name))).toBeUndefined();
  });

  test("is always the same type of chord on the same pitch", () => {
    const pairs = listChords().flatMap((chord) => {
      const alias = chordAlias(chord);
      return alias ? [{ chord, alias }] : [];
    });

    // 20 types on ten sharp and flat roots, four for B and Cb, six for E# and B#.
    expect(pairs).toHaveLength(210);
    for (const { chord, alias } of pairs) {
      expect(alias.type).toBe(chord.type);
      expect(alias.root).not.toBe(chord.root);
      expect(pitchOf(alias.root)).toBe(pitchOf(chord.root));
    }
  });
});
