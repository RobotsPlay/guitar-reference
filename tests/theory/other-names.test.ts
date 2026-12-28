import { describe, expect, test } from "vitest";
import { listChords, otherChordName } from "@/theory";
import { pitchOf } from "../data/counting-rules";
import { findChord } from "./find-chord";

describe("a chord's other name", () => {
  test.each([
    ["C#m7", "Dbm7"],
    ["D# major", "Eb major"],
    ["F#maj7", "Gbmaj7"],
    ["G#7#9", "Ab7#9"],
    ["A#5", "Bb5"],
    ["B major", "Cb major"],
    ["Bmaj7", "Cbmaj7"],
  ])("%s and %s name each other", (one, other) => {
    expect(otherChordName(findChord(one))?.name).toBe(other);
    expect(otherChordName(findChord(other))?.name).toBe(one);
  });

  test.each([
    ["E#dim", "Fdim"],
    ["E#m7b5", "Fm7b5"],
    ["E#dim7", "Fdim7"],
    ["B#dim", "Cdim"],
    ["B#m7b5", "Cm7b5"],
    ["B#dim7", "Cdim7"],
  ])("%s names %s, but not the reverse", (unusual, common) => {
    expect(otherChordName(findChord(unusual))?.name).toBe(common);
    expect(otherChordName(findChord(common))).toBeUndefined();
  });

  test.each(["C major", "Bm7", "E7"])("%s has none", (name) => {
    expect(otherChordName(findChord(name))).toBeUndefined();
  });

  test("is always the same type of chord on the same pitch", () => {
    const pairs = listChords().flatMap((chord) => {
      const other = otherChordName(chord);
      return other ? [{ chord, other }] : [];
    });

    // 20 types on ten sharp and flat roots, four for B and Cb, six for E# and B#.
    expect(pairs).toHaveLength(210);
    for (const { chord, other } of pairs) {
      expect(other.type).toBe(chord.type);
      expect(other.root).not.toBe(chord.root);
      expect(pitchOf(other.root)).toBe(pitchOf(chord.root));
    }
  });
});
