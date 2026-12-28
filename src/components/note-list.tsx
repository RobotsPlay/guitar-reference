import type { CSSProperties } from "react";
import type { ChordNote, Interval } from "@/theory";
import styles from "./note-list.module.css";

/** One color per scale degree. A new interval must be given one here. */
const intervalColors: Record<Interval, string> = {
  "1": "var(--color-interval-1)",
  "3": "var(--color-interval-3)",
  "5": "var(--color-interval-5)",
};

export function NoteList({ notes }: { notes: ChordNote[] }) {
  return (
    <ul className={styles.list} role="list">
      {notes.map(({ note, interval }) => (
        <li
          className={styles.note}
          key={interval}
          style={{ "--note-color": intervalColors[interval] } as CSSProperties}
        >
          {note} <small className={styles.interval}>{interval === "1" ? "Root" : interval}</small>
        </li>
      ))}
    </ul>
  );
}
