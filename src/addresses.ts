import type { Chord } from "@/theory";

/**
 * The last part of a chord's address, such as `am7`, `c-major` or `f-sharp-maj7`. A hyphen
 * follows a sharp or flat, so that `b-flat-9` can only be Bb9, and comes before a type that is
 * a word.
 */
export function chordAddressName({ root, typeIsWord, typeAddressPart }: Chord): string {
  const rootPart = root
    .toLowerCase()
    .replace("#", "-sharp")
    .replace(/(?<=.)b/, "-flat");
  const separator = root.length > 1 || typeIsWord ? "-" : "";
  return `${rootPart}${separator}${typeAddressPart}`;
}

export function chordAddress(chord: Chord): string {
  return `/chords/${chordAddressName(chord)}`;
}
