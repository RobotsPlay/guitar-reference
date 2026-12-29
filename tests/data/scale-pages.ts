/** Written from the spec's coverage list, never from the app. */
const types = [
  "major",
  "Dorian",
  "Phrygian",
  "Lydian",
  "Mixolydian",
  "natural minor",
  "Locrian",
  "major pentatonic",
  "minor pentatonic",
  "blues",
  "harmonic minor",
  "melodic minor",
];

const roots = "C C# Db D D# Eb E F F# Gb G G# Ab A A# Bb B".split(" ");

export const scalePages = roots.flatMap((root) => types.map((type) => `${root} ${type}`));
