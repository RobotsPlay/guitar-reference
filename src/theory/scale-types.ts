import type { Interval } from "./intervals";
import type { KeyType } from "./keys";

export interface ScaleType {
  /** How the type is written after a root, such as the "natural minor" in A natural minor. */
  name: string;
  /** How the type is written in a page address. */
  addressPart: string;
  intervals: readonly Interval[];
  /** The key it belongs to, with that key's root counted up from the scale's own. */
  key: { root: Interval; type: KeyType };
  /** A sentence or two on how the scale is played, where players may expect otherwise. */
  howPlayed?: string;
}

/** Every scale type, in the order the picker shows them. */
export const scaleTypes: readonly ScaleType[] = [
  {
    name: "major",
    addressPart: "major",
    intervals: ["1", "2", "3", "4", "5", "6", "7"],
    key: { root: "1", type: "major" },
  },
  {
    name: "Dorian",
    addressPart: "dorian",
    intervals: ["1", "2", "b3", "4", "5", "6", "b7"],
    key: { root: "b7", type: "major" },
  },
  {
    name: "Phrygian",
    addressPart: "phrygian",
    intervals: ["1", "b2", "b3", "4", "5", "b6", "b7"],
    key: { root: "b6", type: "major" },
  },
  {
    name: "Lydian",
    addressPart: "lydian",
    intervals: ["1", "2", "3", "#4", "5", "6", "7"],
    key: { root: "5", type: "major" },
  },
  {
    name: "Mixolydian",
    addressPart: "mixolydian",
    intervals: ["1", "2", "3", "4", "5", "6", "b7"],
    key: { root: "4", type: "major" },
  },
  {
    name: "natural minor",
    addressPart: "natural-minor",
    intervals: ["1", "2", "b3", "4", "5", "b6", "b7"],
    key: { root: "1", type: "minor" },
  },
  {
    name: "Locrian",
    addressPart: "locrian",
    intervals: ["1", "b2", "b3", "4", "b5", "b6", "b7"],
    key: { root: "b2", type: "major" },
  },
  {
    name: "major pentatonic",
    addressPart: "major-pentatonic",
    intervals: ["1", "2", "3", "5", "6"],
    key: { root: "1", type: "major" },
  },
  {
    name: "minor pentatonic",
    addressPart: "minor-pentatonic",
    intervals: ["1", "b3", "4", "5", "b7"],
    key: { root: "1", type: "minor" },
  },
  {
    name: "blues",
    addressPart: "blues",
    intervals: ["1", "b3", "4", "b5", "5", "b7"],
    key: { root: "1", type: "minor" },
  },
  {
    name: "harmonic minor",
    addressPart: "harmonic-minor",
    intervals: ["1", "2", "b3", "4", "5", "b6", "7"],
    key: { root: "1", type: "minor" },
  },
  {
    name: "melodic minor",
    addressPart: "melodic-minor",
    intervals: ["1", "2", "b3", "4", "5", "6", "7"],
    key: { root: "1", type: "minor" },
    howPlayed:
      "Played the same going up and down. In classical music, it comes down as natural minor.",
  },
];
