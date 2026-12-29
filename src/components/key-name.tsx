import { SpokenText } from "@/components/spoken-text";
import { keyInWords } from "@/spoken-words";
import type { Key } from "@/theory";

/** The prop is `of` because React keeps `key` for itself. */
export function KeyName({ of: key }: { of: Key }) {
  return <SpokenText shown={key.name} spoken={keyInWords(key)} />;
}
