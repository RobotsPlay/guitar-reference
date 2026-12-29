import { useId } from "react";
import type { ChartLabel } from "@/chart-label";
import { ByChartLabel } from "@/components/by-chart-label";
import { ChartLabelSwitch } from "@/components/chart-label-switch";
import { ChordChart } from "@/components/chord-chart";
import type { ChordShape } from "@/theory";
import styles from "./chord-charts.module.css";

const hints: Record<ChartLabel, string> = {
  fingers: "Finger numbers are suggestions: 1 is the index finger, 4 the pinky.",
  notes: "Colors follow each note's interval from the root.",
  intervals: "R is the root.",
};

/** A chord's shapes, the usual one first, with the switch for what they show. */
export function ChordCharts({ shapes }: { shapes: ChordShape[] }) {
  const headingId = useId();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 className={styles.heading} id={headingId}>
        Shapes
      </h2>
      <ChartLabelSwitch />
      <div className={styles.charts}>
        {shapes.map((shape, place) => (
          <ChordChart key={place} shape={shape} isUsual={place === 0} />
        ))}
      </div>
      <div className={styles.hint}>
        <ByChartLabel>{(label) => `${hints[label]} Solid dots are roots.`}</ByChartLabel>
      </div>
    </section>
  );
}
