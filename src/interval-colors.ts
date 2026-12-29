import type { Interval } from "@/theory";

/** One color per scale degree, with b5 on its own. A new interval must be given one here. */
export const intervalColors: Record<Interval, string> = {
  "1": "var(--color-interval-1)",
  b2: "var(--color-interval-2)",
  "2": "var(--color-interval-2)",
  b3: "var(--color-interval-3)",
  "3": "var(--color-interval-3)",
  "4": "var(--color-interval-4)",
  "#4": "var(--color-interval-4)",
  b5: "var(--color-interval-flat-5)",
  "5": "var(--color-interval-5)",
  "#5": "var(--color-interval-5)",
  b6: "var(--color-interval-6)",
  "6": "var(--color-interval-6)",
  bb7: "var(--color-interval-7)",
  b7: "var(--color-interval-7)",
  "7": "var(--color-interval-7)",
  "9": "var(--color-interval-2)",
  "#9": "var(--color-interval-2)",
};
