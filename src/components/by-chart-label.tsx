import type { ReactNode } from "react";
import { chartLabels, type ChartLabel } from "@/chart-label";
import styles from "./by-chart-label.module.css";

/** Prebuilds a version for every label. Only the chosen one is shown and read aloud. */
export function ByChartLabel({ children }: { children: (label: ChartLabel) => ReactNode }) {
  return chartLabels.map((label) => (
    <div className={styles.version} data-under-label={label} key={label}>
      {children(label)}
    </div>
  ));
}
