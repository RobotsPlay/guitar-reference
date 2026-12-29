import { describe, expect, test } from "vitest";
import { listKeys, relatedKeys } from "@/theory";
import { keyAnswers } from "../data/answer-table";
import { findKey } from "./find-key";

const related = (name: string) =>
  Object.fromEntries(
    relatedKeys(findKey(name)).map(({ relationship, key: { item, usual } }) => [
      relationship,
      usual ? `${item.name} (${usual.name})` : item.name,
    ]),
  );

/** The published signature as one number: sharps count up from 0, and flats down. */
const signatures = keyAnswers.map(({ key, signature }) => {
  const [count, kind = ""] = signature.split(" ");
  const altered = count === "no" ? 0 : Number(count);
  const [root, mode] = key.split(" ");
  return { key, root, mode, signature: kind.startsWith("flat") ? -altered : altered };
});

/** Related keys with eight or more sharps or flats, which have no signature of their own. */
const withoutSignatures: Record<string, Record<string, string>> = {
  "C# major": { "fifth up": "G# major (Ab major)" },
  "Cb major": { parallel: "Cb minor (B minor)", "fifth down": "Fb major (E major)" },
  "Db major": { parallel: "Db minor (C# minor)" },
  "Gb major": { parallel: "Gb minor (F# minor)" },
  "D# minor": { parallel: "D# major (Eb major)" },
  "G# minor": { parallel: "G# major (Ab major)" },
  "A# minor": { parallel: "A# major (Bb major)", "fifth up": "E# minor (F minor)" },
  "Ab minor": { "fifth down": "Db minor (C# minor)" },
};

describe("a key's related keys", () => {
  test("come in the page's order", () => {
    expect(relatedKeys(findKey("C major")).map(({ relationship }) => relationship)).toEqual([
      "relative",
      "parallel",
      "fifth up",
      "fifth down",
    ]);
  });

  test("ten have no page of their own", () => {
    const both = listKeys().flatMap((key) => relatedKeys(key).filter(({ key }) => key.usual));
    expect(both).toHaveLength(10);
  });

  test.each(signatures)("$key matches the published signatures", (own) => {
    const otherMode = own.mode === "major" ? "minor" : "major";
    const published = (mode: string | undefined, signature: number) =>
      signatures.find((other) => other.mode === mode && other.signature === signature)?.key;

    const expected = {
      relative: published(otherMode, own.signature),
      parallel: signatures.find(({ root, mode }) => root === own.root && mode === otherMode)?.key,
      "fifth up": published(own.mode, own.signature + 1),
      "fifth down": published(own.mode, own.signature - 1),
    };
    const unpublished = withoutSignatures[own.key] ?? {};
    // Written by hand only where the table has no answer.
    for (const [relationship, key] of Object.entries(expected)) {
      expect(key === undefined, relationship).toBe(relationship in unpublished);
    }
    expect(related(own.key)).toEqual({ ...expected, ...unpublished });
  });
});
