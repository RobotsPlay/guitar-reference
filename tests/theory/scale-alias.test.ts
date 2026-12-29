import { describe, expect, test } from "vitest";
import { listScales, scaleAlias } from "@/theory";
import { pitchOf } from "../data/counting-rules";
import { findScale } from "./find-scale";

describe("a scale's alias", () => {
  test.each([
    ["C# Dorian", "Db Dorian"],
    ["D# blues", "Eb blues"],
    ["F# major", "Gb major"],
    ["G# harmonic minor", "Ab harmonic minor"],
    ["A# minor pentatonic", "Bb minor pentatonic"],
  ])("%s and %s name each other", (one, other) => {
    expect(scaleAlias(findScale(one))?.name).toBe(other);
    expect(scaleAlias(findScale(other))?.name).toBe(one);
  });

  // Cb scales have no page, so B scales have nothing to name.
  test.each(["C major", "E Phrygian", "B major", "B Locrian"])("%s has none", (name) => {
    expect(scaleAlias(findScale(name))).toBeUndefined();
  });

  test("is always the same type of scale on the same pitch", () => {
    const pairs = listScales().flatMap((scale) => {
      const alias = scaleAlias(scale);
      return alias ? [{ scale, alias }] : [];
    });

    // 12 types on ten sharp and flat roots.
    expect(pairs).toHaveLength(120);
    for (const { scale, alias } of pairs) {
      expect(alias.type).toBe(scale.type);
      expect(alias.root).not.toBe(scale.root);
      expect(pitchOf(alias.root)).toBe(pitchOf(scale.root));
    }
  });
});
