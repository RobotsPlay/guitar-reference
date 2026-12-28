import Link from "next/link";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.name} href="/">
        Guitar Reference
      </Link>
    </header>
  );
}
