import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./link-list.module.css";

export function LinkList({ links }: { links: { href: string; text: ReactNode }[] }) {
  return (
    <ul className={styles.list} role="list">
      {links.map(({ href, text }) => (
        <li key={href}>
          <Link className={styles.link} href={href}>
            {text}
          </Link>
        </li>
      ))}
    </ul>
  );
}
