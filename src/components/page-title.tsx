import type { ReactNode } from "react";
import styles from "./page-title.module.css";

interface PageTitleProps {
  children: ReactNode;
  /** A line under the title, such as a chord's full name. */
  detail?: ReactNode;
}

export function PageTitle({ children, detail }: PageTitleProps) {
  return (
    <div className={styles.band}>
      <h1 className={styles.title}>{children}</h1>
      {detail && <p className={styles.detail}>{detail}</p>}
    </div>
  );
}
