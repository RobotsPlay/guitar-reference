import type { CSSProperties } from "react";
import { SpokenText } from "@/components/spoken-text";
import { intervalColors } from "@/interval-colors";
import { intervalInWords, noteInWords } from "@/spoken-words";
import type { NoteInContext } from "@/theory";
import styles from "./note-list.module.css";

/** Read aloud with a pause between note and interval, as in "E flat, flat third". */
export function NoteList({ notes }: { notes: NoteInContext[] }) {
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
