import type { ReactNode } from "react";
import styles from "./page-title.module.css";

interface PageTitleProps {
  children: ReactNode;
  /** A line under the title, such as a chord's full name. */
  detail?: ReactNode;
  /** A key's notes, on one line. */
  notes?: ReactNode;
}

export function PageTitle({ children, detail, notes }: PageTitleProps) {
  return (
    <div className={styles.band}>
      <h1 className={styles.title}>{children}</h1>
      {detail && <p className={styles.detail}>{detail}</p>}
      {notes && <p className={styles.notes}>{notes}</p>}
    </div>
  );
}
