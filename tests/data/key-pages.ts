/** Written from the spec's coverage list, never from the app. Majors first, then minors. */
export const keyPages = [
  ..."C C# Db D Eb E F F# Gb G Ab A Bb B Cb".split(" ").map((root) => `${root} major`),
  ..."C C# D D# Eb E F F# G G# Ab A A# Bb B".split(" ").map((root) => `${root} minor`),
];
