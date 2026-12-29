import type { ReactNode } from "react";
import styles from "./with-side-column.module.css";

/** Sections beside the main ones in a tinted column on a laptop, and after them on a phone. */
export function WithSideColumn({ children, side }: { children: ReactNode; side: ReactNode }) {
  return (
    <div className={styles.columns}>
      <div>{children}</div>
      <div className={styles.side}>{side}</div>
    </div>
  );
}
