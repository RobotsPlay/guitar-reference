import { pitchOf } from "./intervals";

/**
 * A chord, scale or key named to suit the page that mentions it. When that name has no page,
 * `usual` is the same thing under the name that does, such as E major for Fb major.
 */
export interface Mention<Item> {
  item: Item;
  usual?: Item;
}

/** Mentions the item, given every item of its kind that has a page. */
export function mention<Item extends { root: string; name: string }>(
  item: Item,
  sameKind: readonly Item[],
): Mention<Item> {
  if (sameKind.some(({ name }) => name === item.name)) return { item };

  const usual = sameKind.find(({ root }) => pitchOf(root) === pitchOf(item.root));
  if (!usual) throw new Error(`${item.name} has no page under any name`);
  return { item, usual };
}

/** Whichever of the two names has a page. */
export function pageFor<Item>({ item, usual }: Mention<Item>): Item {
  return usual ?? item;
}
