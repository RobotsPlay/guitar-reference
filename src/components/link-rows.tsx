import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./link-rows.module.css";

interface LinkRow {
  href: string;
  text: ReactNode;
  /** A few words on the link, such as how a key is related. */
  detail?: string;
}

/** One link to a row, with a line between rows. */
export function LinkRows({ rows }: { rows: LinkRow[] }) {
  return (
    <ul className={styles.rows} role="list">
      {rows.map(({ href, text, detail }) => (
        <li className={styles.row} key={href}>
          <Link className={styles.link} href={href}>
            {text}
          </Link>
          {detail && (
            <>
              {" "}
              <span className={styles.detail}>{detail}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
