import { listKeys, type Key } from "@/theory";

export function findKey(name: string): Key {
  const key = listKeys().find((candidate) => candidate.name === name);
  if (!key) throw new Error(`${name} has no page`);
  return key;
}
