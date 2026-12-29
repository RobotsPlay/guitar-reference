import type { ReactNode } from "react";
import styles from "./hint.module.css";

/** Small print under a chart or a list of notes. */
export function Hint({ children }: { children: ReactNode }) {
  return <div className={styles.hint}>{children}</div>;
}
