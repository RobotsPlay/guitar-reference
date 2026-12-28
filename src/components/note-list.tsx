import type { CSSProperties } from "react";
import type { ChordNote } from "@/theory";
import styles from "./note-list.module.css";

export function NoteList({ notes }: { notes: ChordNote[] }) {
  return (
    <ul className={styles.list} role="list">
      {notes.map(({ note, interval }) => (
        <li
          className={styles.note}
          key={interval}
          style={{ "--note-color": `var(--color-interval-${interval})` } as CSSProperties}
        >
          {note} <small className={styles.interval}>{interval === "1" ? "Root" : interval}</small>
        </li>
      ))}
    </ul>
  );
}
