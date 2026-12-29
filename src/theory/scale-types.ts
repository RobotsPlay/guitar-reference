import type { Interval } from "./intervals";

export interface ScaleType {
  /** How the type is written after a root, such as the "natural minor" in A natural minor. */
  name: string;
  /** How the type is written in a page address. */
  addressPart: string;
  intervals: readonly Interval[];
  /** A sentence or two on how the scale is played, where players may expect otherwise. */
  howPlayed?: string;
}

/** Every scale type, in the order the picker shows them. */
export const scaleTypes: readonly ScaleType[] = [
  {
    name: "major",
    addressPart: "major",
    intervals: ["1", "2", "3", "4", "5", "6", "7"],
  },
  {
    name: "Dorian",
    addressPart: "dorian",
    intervals: ["1", "2", "b3", "4", "5", "6", "b7"],
  },
  {
    name: "Phrygian",
    addressPart: "phrygian",
    intervals: ["1", "b2", "b3", "4", "5", "b6", "b7"],
  },
  {
    name: "Lydian",
    addressPart: "lydian",
    intervals: ["1", "2", "3", "#4", "5", "6", "7"],
  },
  {
    name: "Mixolydian",
    addressPart: "mixolydian",
    intervals: ["1", "2", "3", "4", "5", "6", "b7"],
  },
  {
    name: "natural minor",
    addressPart: "natural-minor",
    intervals: ["1", "2", "b3", "4", "5", "b6", "b7"],
  },
  {
    name: "Locrian",
    addressPart: "locrian",
    intervals: ["1", "b2", "b3", "4", "b5", "b6", "b7"],
  },
  {
    name: "major pentatonic",
    addressPart: "major-pentatonic",
    intervals: ["1", "2", "3", "5", "6"],
  },
  {
    name: "minor pentatonic",
    addressPart: "minor-pentatonic",
    intervals: ["1", "b3", "4", "5", "b7"],
  },
  {
    name: "blues",
    addressPart: "blues",
    intervals: ["1", "b3", "4", "b5", "5", "b7"],
  },
  {
    name: "harmonic minor",
    addressPart: "harmonic-minor",
    intervals: ["1", "2", "b3", "4", "5", "b6", "7"],
  },
  {
    name: "melodic minor",
    addressPart: "melodic-minor",
    intervals: ["1", "2", "b3", "4", "5", "6", "7"],
    howPlayed:
      "Played the same going up and down. In classical music, it comes down as natural minor.",
  },
];
