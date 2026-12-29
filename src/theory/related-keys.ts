import { noteAbove, type Interval } from "./intervals";
import { mentionKey, type Key, type KeyType } from "./keys";
import type { Mention } from "./mention";

export interface RelatedKey {
  relationship: "relative" | "parallel" | "fifth up" | "fifth down";
  key: Mention<Key>;
}

const otherType: Record<KeyType, KeyType> = { major: "minor", minor: "major" };

/** How far the relative key's root sits above the key's own. */
const relativeRoots: Record<KeyType, Interval> = { major: "6", minor: "b3" };

/** The keys closest to this one, each named to suit it. */
export function relatedKeys({ root, type }: Key): RelatedKey[] {
  const at = (interval: Interval, relatedType: KeyType) =>
    mentionKey(noteAbove(root, interval), relatedType);

  return [
    { relationship: "relative", key: at(relativeRoots[type], otherType[type]) },
    { relationship: "parallel", key: at("1", otherType[type]) },
    { relationship: "fifth up", key: at("5", type) },
    // A fourth up is the same note as a fifth down.
    { relationship: "fifth down", key: at("4", type) },
  ];
}
