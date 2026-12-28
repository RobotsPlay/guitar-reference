import { useId, type ReactNode } from "react";
import styles from "./section.module.css";

export function Section({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const headingId = useId();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 className={styles.heading} id={headingId}>
        {heading}
      </h2>
      {children}
    </section>
  );
}
