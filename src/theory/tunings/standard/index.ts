import type { Tuning } from "../tuning";
import { chordShapes } from "./chord-shapes";
import { usualShapes } from "./usual-shapes";

export const standard: Tuning = {
  name: "Standard",
  openStrings: ["E2", "A2", "D3", "G3", "B3", "E4"],
  chordShapes,
  usualShapes,
};
