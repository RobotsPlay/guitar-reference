import { SpokenText } from "@/components/spoken-text";
import { scaleInWords } from "@/spoken-words";
import type { Scale } from "@/theory";

export function ScaleName({ scale }: { scale: Scale }) {
  return <SpokenText shown={scale.name} spoken={scaleInWords(scale)} />;
}
