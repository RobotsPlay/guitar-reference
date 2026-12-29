/**
 * How far each interval sits above the root, counted in half steps and in letters. Written by
 * hand, apart from the app and without Tonal.
 */
const intervalSizes: Record<string, { halfSteps: number; letters: number }> = {
  "1": { halfSteps: 0, letters: 0 },
  b2: { halfSteps: 1, letters: 1 },
  "2": { halfSteps: 2, letters: 1 },
  b3: { halfSteps: 3, letters: 2 },
  "3": { halfSteps: 4, letters: 2 },
  "4": { halfSteps: 5, letters: 3 },
  "#4": { halfSteps: 6, letters: 3 },
  b5: { halfSteps: 6, letters: 4 },
  "5": { halfSteps: 7, letters: 4 },
  "#5": { halfSteps: 8, letters: 4 },
  b6: { halfSteps: 8, letters: 5 },
  "6": { halfSteps: 9, letters: 5 },
  bb7: { halfSteps: 9, letters: 6 },
  b7: { halfSteps: 10, letters: 6 },
  "7": { halfSteps: 11, letters: 6 },
  "9": { halfSteps: 14, letters: 8 },
  "#9": { halfSteps: 15, letters: 8 },
};

const letters = "CDEFGAB";
const naturalPitches = [0, 2, 4, 5, 7, 9, 11];
const accidentals: Record<string, number> = { "": 0, "#": 1, "##": 2, b: -1, bb: -2 };

/** The note's place among the 12 pitches, counting up from C. */
export function pitchOf(note: string): number {
  const natural = naturalPitches[letters.indexOf(note.charAt(0))];
  const accidental = accidentals[note.slice(1)];
  if (natural === undefined || accidental === undefined) throw new Error(`Can't read "${note}"`);
  return (natural + accidental + 12) % 12;
}

/** How far an interval sits above the root, ignoring octaves. */
export function intervalSize(interval: string) {
  const size = intervalSizes[interval];
  if (!size) throw new Error(`No counting rule for "${interval}"`);
  return { halfSteps: size.halfSteps % 12, letters: size.letters % 7 };
}

/** The distance up from one note to the next, ignoring octaves. */
export function distanceUp(from: string, to: string) {
  return {
    halfSteps: (pitchOf(to) - pitchOf(from) + 12) % 12,
    letters: (letters.indexOf(to.charAt(0)) - letters.indexOf(from.charAt(0)) + 7) % 7,
  };
}
