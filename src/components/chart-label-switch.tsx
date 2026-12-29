"use client";

import { useId, useSyncExternalStore } from "react";
import {
  chartLabels,
  chooseChartLabel,
  currentChartLabel,
  defaultChartLabel,
  subscribeToChartLabel,
  type ChartLabel,
} from "@/chart-label";
import styles from "./chart-label-switch.module.css";

const names: Record<ChartLabel, string> = {
  fingers: "Fingers",
  notes: "Notes",
  intervals: "Intervals",
};

/** Chooses what every chart shows. */
export function ChartLabelSwitch() {
  const groupName = useId();
  const chosen = useSyncExternalStore(
    subscribeToChartLabel,
    currentChartLabel,
    () => defaultChartLabel,
  );

  return (
    <div className={styles.bar}>
      <fieldset className={styles.options}>
        <legend className={styles.legend}>Chart labels</legend>
        {chartLabels.map((label) => (
          <label className={styles.option} data-label={label} key={label}>
            <input
              className={styles.input}
              type="radio"
              name={groupName}
              value={label}
              checked={label === chosen}
              onChange={() => chooseChartLabel(label)}
            />
            {names[label]}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
