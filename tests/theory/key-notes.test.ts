import { describe, expect, test } from "vitest";
import { keyAlias, keyNotes, keysWithoutPages, listKeys } from "@/theory";
import { keyAnswers } from "../data/answer-table";
import { keyPages } from "../data/key-pages";
import { findKey } from "./find-key";

test("every key in the spec has a page, majors first, and no others", () => {
  expect(keyPages).toHaveLength(30);
  expect(listKeys().map(({ name }) => name)).toEqual(keyPages);
});

test("every key has a published signature", () => {
  expect(keyAnswers.map(({ key }) => key)).toEqual(keyPages);
});

test.each(keyAnswers)("$key has its published notes, with $signature", ({ key, ...answer }) => {
  const notes = keyNotes(findKey(key));
  const altered = notes.filter((note) => note.length > 1);
  const [count, kind = ""] = answer.signature.split(" ");

  expect(notes).toEqual(answer.notes);
  expect(altered).toHaveLength(count === "no" ? 0 : Number(count));
  expect(altered.every((note) => note.slice(1) === (kind.startsWith("sharp") ? "#" : "b"))).toBe(
    true,
  );
});

describe("a key's alias", () => {
  const pairs = [
    ["C# major", "Db major"],
    ["F# major", "Gb major"],
    ["B major", "Cb major"],
    ["D# minor", "Eb minor"],
    ["G# minor", "Ab minor"],
    ["A# minor", "Bb minor"],
  ] as const;

  test.each(pairs)("%s and %s name each other", (one, other) => {
    expect(keyAlias(findKey(one))?.name).toBe(other);
    expect(keyAlias(findKey(other))?.name).toBe(one);
  });

  test("no other key has one", () => {
    const withAlias = listKeys().filter((key) => keyAlias(key));
    expect(withAlias.map(({ name }) => name).sort()).toEqual(pairs.flat().sort());
  });
});

test("the 12 other names with one sharp or flat lead to the usual key", () => {
  const found = keysWithoutPages().map(({ item, usual }) => `${item.name} to ${usual.name}`);
  expect(found.sort()).toEqual(
    [
      "G# major to Ab major",
      "D# major to Eb major",
      "A# major to Bb major",
      "E# major to F major",
      "B# major to C major",
      "Fb major to E major",
      "Db minor to C# minor",
      "Gb minor to F# minor",
      "Cb minor to B minor",
      "Fb minor to E minor",
      "E# minor to F minor",
      "B# minor to C minor",
    ].sort(),
  );
});
