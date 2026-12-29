import { noteAbove, type Interval } from "./intervals";
import { mentionKey, type Key, type KeyMode } from "./keys";
import type { Mention } from "./mention";

export interface RelatedKey {
  relationship: "relative" | "parallel" | "fifth up" | "fifth down";
  key: Mention<Key>;
}

const otherMode: Record<KeyMode, KeyMode> = { major: "minor", minor: "major" };

/** How far the relative key's root sits above the key's own. */
const relativeRoots: Record<KeyMode, Interval> = { major: "6", minor: "b3" };

/** The keys closest to this one, each named to suit it. */
export function relatedKeys({ root, mode }: Key): RelatedKey[] {
  const at = (interval: Interval, relatedMode: KeyMode) =>
    mentionKey(noteAbove(root, interval), relatedMode);

  return [
    { relationship: "relative", key: at(relativeRoots[mode], otherMode[mode]) },
    { relationship: "parallel", key: at("1", otherMode[mode]) },
    { relationship: "fifth up", key: at("5", mode) },
    // A fourth up is the same note as a fifth down.
    { relationship: "fifth down", key: at("4", mode) },
  ];
}
