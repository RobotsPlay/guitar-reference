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
export { keyChords } from "./key-chords";
export type { KeyChord, KeyChords } from "./key-chords";
export { keyScales } from "./key-scales";
export type { KeyScales } from "./key-scales";
export { keyAlias, keyNotes, keysWithoutPages, listKeys } from "./keys";
export type { Key } from "./keys";
export { pageFor } from "./mention";
export type { Mention } from "./mention";
export type { NoteInContext } from "./notes";
export { relatedKeys } from "./related-keys";
export type { RelatedKey } from "./related-keys";
export { listScales, scaleAlias, scaleKey, scaleNotes } from "./scales";
export type { Scale, ScaleKey } from "./scales";
export type { Finger } from "./tunings/tuning";
