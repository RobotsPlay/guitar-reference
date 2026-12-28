import { listChords, type Chord } from "@/theory";

export function findChord(name: string): Chord {
  const chord = listChords().find((candidate) => candidate.name === name);
  if (!chord) throw new Error(`${name} has no page`);
  return chord;
}
