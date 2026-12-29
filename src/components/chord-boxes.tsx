import Link from "next/link";
import { chordAddress } from "@/addresses";
import { MentionName } from "@/components/mention-name";
import { SpokenText } from "@/components/spoken-text";
import { chordInWords, numeralInWords } from "@/spoken-words";
import type { KeyChord } from "@/theory";
import styles from "./chord-boxes.module.css";

/** Chords of a key, each with its numeral. Read aloud as "six, A minor". */
export function ChordBoxes({ chords }: { chords: KeyChord[] }) {
  return (
    <ul className={styles.boxes} role="list">
      {chords.map(({ numeral, chord }) => (
        <li key={numeral}>
          <Link className={styles.box} href={chordAddress(chord.usual ?? chord.item)}>
            <span className={styles.numeral}>
              <SpokenText shown={numeral} spoken={`${numeralInWords(numeral)},`} />
            </span>{" "}
            <span>
              <MentionName
                mention={chord}
                shown={({ shortName }) => shortName}
                spoken={chordInWords}
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
