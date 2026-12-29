import { SpokenText } from "@/components/spoken-text";
import type { Mention } from "@/theory";

interface MentionNameProps<Item> {
  mention: Mention<Item>;
  /** The item's name as written. Its full name, unless this says otherwise. */
  shown?: (item: Item) => string;
  spoken: (item: Item) => string;
}

/** The name that suits the page, with the usual one if only that has a page: "Fb (E)". */
export function MentionName<Item extends { name: string }>({
  mention: { item, usual },
  shown = ({ name }) => name,
  spoken,
}: MentionNameProps<Item>) {
  return usual ? (
    <SpokenText
      shown={`${shown(item)} (${shown(usual)})`}
      spoken={`${spoken(item)}, ${spoken(usual)}`}
    />
  ) : (
    <SpokenText shown={shown(item)} spoken={spoken(item)} />
  );
}
