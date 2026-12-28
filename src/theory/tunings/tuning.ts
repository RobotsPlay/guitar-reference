export interface Tuning {
  name: string;
  /** Open-string notes with their octave, lowest string first. */
  openStrings: readonly [string, string, string, string, string, string];
}
