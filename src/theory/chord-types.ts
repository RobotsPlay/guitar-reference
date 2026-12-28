import type { Interval } from "./intervals";

interface ChordTypeEntry {
  name: string;
  /** How the type is written in a page address. */
  addressPart: string;
  intervals: readonly Interval[];
}

export const chordTypes = {
  major: { name: "major", addressPart: "major", intervals: ["1", "3", "5"] },
} as const satisfies Record<string, ChordTypeEntry>;

export type ChordTypeId = keyof typeof chordTypes;
