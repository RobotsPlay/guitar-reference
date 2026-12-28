import type { Chord } from "@/theory";

/** The last part of a chord's address, such as `c-major`. */
export function chordAddressName({ root, typeAddressPart }: Chord): string {
  return `${root.toLowerCase()}-${typeAddressPart}`;
}

export function chordAddress(chord: Chord): string {
  return `/chords/${chordAddressName(chord)}`;
}
