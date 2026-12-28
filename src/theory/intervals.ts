import { Note } from "tonal";

/** Our interval labels, matched to Tonal's names for them. */
const tonalNames = {
  "1": "1P",
  "3": "3M",
  "5": "5P",
} as const;

export type Interval = keyof typeof tonalNames;

export function noteAbove(root: string, interval: Interval): string {
  const note = Note.transpose(root, tonalNames[interval]);
  if (!note) throw new Error(`No note is a ${interval} above "${root}"`);
  return note;
}
