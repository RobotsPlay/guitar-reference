import { rootBelow } from "./intervals";
import type { Key } from "./keys";
import type { Mention } from "./mention";
import { scaleTypes } from "./scale-types";
import { isMode, mentionScale, type Scale } from "./scales";

export interface KeyScales {
  onSameRoot: Mention<Scale>[];
  /** The modes that share a major key's notes, each on its own root. Minor keys have none. */
  modes: Mention<Scale>[];
}

/** Every scale that belongs to the key, each named to suit it. */
export function keyScales({ root, type: keyType }: Key): KeyScales {
  const types = scaleTypes.filter(({ key }) => key.type === keyType);

  return {
    onSameRoot: types.filter((type) => !isMode(type)).map((type) => mentionScale(root, type)),
    modes: types.filter(isMode).map((type) => mentionScale(rootBelow(root, type.key.root), type)),
  };
}
