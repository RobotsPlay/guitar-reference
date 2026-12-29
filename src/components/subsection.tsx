import type { ReactNode } from "react";
import styles from "./subsection.module.css";

/** A smaller heading and its content, inside a section. */
export function Subsection({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  return (
    <div className={styles.subsection}>
      <h3 className={styles.heading}>{heading}</h3>
      {children}
    </div>
  );
}
