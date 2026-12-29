import { listScales, type Scale } from "@/theory";

export function findScale(name: string): Scale {
  const scale = listScales().find((candidate) => candidate.name === name);
  if (!scale) throw new Error(`${name} has no page`);
  return scale;
}
