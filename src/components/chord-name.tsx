import { SpokenText } from "@/components/spoken-text";
import { chordInWords } from "@/spoken-words";
import type { Chord } from "@/theory";

export function ChordName({ chord }: { chord: Chord }) {
  return <SpokenText shown={chord.name} spoken={chordInWords(chord)} />;
}
