import { noteAbove, simpleName, type Interval } from "./intervals";

/** A note of a chord or scale. */
export interface NoteInContext {
  note: string;
  /** The everyday name of a double sharp or flat, such as A for Bbb. Other notes have none. */
  simpleNote?: string;
  interval: Interval;
}

/** The note at each interval above the root, spelled for that root. */
export function notesAbove(root: string, intervals: readonly Interval[]): NoteInContext[] {
  return intervals.map((interval) => {
    const note = noteAbove(root, interval);
    return { note, simpleNote: simpleName(note), interval };
  });
}
