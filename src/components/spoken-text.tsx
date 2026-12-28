import styles from "./spoken-text.module.css";

/** Text that shows symbols, such as C#m7, but is read aloud as words. */
export function SpokenText({ shown, spoken }: { shown: string; spoken: string }) {
  if (shown === spoken) return shown;

  return (
    <>
      <span aria-hidden="true">{shown}</span>
      <span className={styles.spoken}>{spoken}</span>
    </>
  );
}
