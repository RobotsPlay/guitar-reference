import type { CSSProperties } from "react";
import { SpokenText } from "@/components/spoken-text";
import { intervalInWords, noteInWords } from "@/spoken-words";
import type { ChordNote, Interval } from "@/theory";
import styles from "./note-list.module.css";

/** One color per scale degree, with b5 on its own. A new interval must be given one here. */
const intervalColors: Record<Interval, string> = {
  "1": "var(--color-interval-1)",
  "2": "var(--color-interval-2)",
  b3: "var(--color-interval-3)",
  "3": "var(--color-interval-3)",
  "4": "var(--color-interval-4)",
  b5: "var(--color-interval-flat-5)",
  "5": "var(--color-interval-5)",
  "#5": "var(--color-interval-5)",
  "6": "var(--color-interval-6)",
  bb7: "var(--color-interval-7)",
  b7: "var(--color-interval-7)",
  "7": "var(--color-interval-7)",
  "9": "var(--color-interval-2)",
  "#9": "var(--color-interval-2)",
};

/** Read aloud with a pause between note and interval, as in "E flat, flat third". */
export function NoteList({ notes }: { notes: ChordNote[] }) {
  return (
    <ul className={styles.list} role="list">
      {notes.map(({ note, simpleNote, interval }) => (
        <li
          className={styles.note}
          key={interval}
          style={{ "--note-color": intervalColors[interval] } as CSSProperties}
        >
          <SpokenText
            shown={simpleNote ? `${note} (${simpleNote})` : note}
            spoken={`${[note, ...(simpleNote ? [simpleNote] : [])].map(noteInWords).join(", ")},`}
          />{" "}
          <small className={styles.interval}>
            <SpokenText
              shown={interval === "1" ? "Root" : interval}
              spoken={intervalInWords(interval)}
            />
          </small>
        </li>
      ))}
    </ul>
  );
}
