/**
 * The theory module's front door. Everything else in this folder is private, and a lint rule
 * keeps it that way. It answers with names and facts. A chord or scale says how its
 * type is written in an address, but building addresses and pages is the app's job.
 */
export { chordShapes } from "./chord-shapes";
export type { Barre, ChordShape, PlayedNote, ShapeString } from "./chord-shapes";
export { chordAlias, chordNotes, listChords } from "./chords";
export type { Chord } from "./chords";
export type { Interval } from "./intervals";
export type { NoteInContext } from "./notes";
export { listScales, scaleAlias, scaleNotes } from "./scales";
export type { Scale } from "./scales";
export type { Finger } from "./tunings/tuning";
