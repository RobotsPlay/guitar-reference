/**
 * The theory module's front door. Everything else in this folder is private, and a lint rule
 * keeps it that way. It answers with names and facts. A chord says how its type is
 * written in an address, but building addresses and pages is the app's job.
 */
export { chordNotes, listChords, otherChordName } from "./chords";
export type { Chord, ChordNote } from "./chords";
export type { Interval } from "./intervals";
