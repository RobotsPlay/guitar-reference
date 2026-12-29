import type { Chord, Key, Scale } from "@/theory";

/** A root in an address, with sharps and flats as words, such as `f-sharp`. */
function rootPart(root: string): string {
  return root
    .toLowerCase()
    .replace("#", "-sharp")
    .replace(/(?<=.)b/, "-flat");
}

/**
 * The last part of a chord's address, such as `am7`, `c-major` or `f-sharp-maj7`. A hyphen
 * follows a sharp or flat, so that `b-flat-9` can only be Bb9, and comes before a type that is
 * a word.
 */
export function chordAddressName({ root, type }: Chord): string {
  const separator = root.length > 1 || type.symbolIsWord ? "-" : "";
  return `${rootPart(root)}${separator}${type.addressPart}`;
}

export function chordAddress(chord: Chord): string {
  return `/chords/${chordAddressName(chord)}`;
}

/** The last part of a scale's address, such as `a-dorian` or `c-sharp-natural-minor`. */
export function scaleAddressName({ root, type }: Scale): string {
  return `${rootPart(root)}-${type.addressPart}`;
}

export function scaleAddress(scale: Scale): string {
  return `/scales/${scaleAddressName(scale)}`;
}

/** The last part of a key's address, such as `f-sharp-major`. */
export function keyAddressName({ root, type }: Key): string {
  return `${rootPart(root)}-${type}`;
}

export function keyAddress(key: Key): string {
  return `/keys/${keyAddressName(key)}`;
}
