/**
 * The theory module's front door. Everything else in this folder is private, and a lint rule
 * keeps it that way. It answers with names and facts, never addresses or pages.
 */
export { chordNotes, listChords } from "./chords";
export type { Chord, ChordNote } from "./chords";
export type { Interval } from "./intervals";
