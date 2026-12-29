import { useId, type CSSProperties } from "react";
import type { ChartLabel } from "@/chart-label";
import { ByChartLabel } from "@/components/by-chart-label";
import { SpokenText } from "@/components/spoken-text";
import { intervalColors } from "@/interval-colors";
import { noteInWords, shapeInWords } from "@/spoken-words";
import type { ChordShape, Finger, PlayedNote } from "@/theory";
import styles from "./chord-chart.module.css";

const fingerColors: Record<Finger, string> = {
  1: "var(--color-finger-1)",
  2: "var(--color-finger-2)",
  3: "var(--color-finger-3)",
  4: "var(--color-finger-4)",
};

/** Shapes that fit in this many frets from the nut are drawn from the nut. */
const fewestRows = 4;

/** The numbers and colors that the stylesheet places and paints a part with. */
const css = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

const colorsOf = ({ finger, interval }: PlayedNote) => ({
  "--finger-color": finger ? fingerColors[finger] : "var(--color-text)",
  "--interval-color": intervalColors[interval],
});

function printedLabel({ finger, note, interval }: PlayedNote, label: ChartLabel): string {
  if (label === "fingers") return finger ? String(finger) : "";
  if (label === "notes") return note;
  return interval === "1" ? "R" : interval;
}

interface ChordChartProps {
  shape: ChordShape;
  isUsual: boolean;
}

/** One way to play a chord, as a drawing and as text for screen readers, under every label. */
export function ChordChart({ shape, isUsual }: ChordChartProps) {
  const captionId = useId();

  return (
    <figure className={styles.chart} aria-labelledby={captionId}>
      <Caption id={captionId} shape={shape} isUsual={isUsual} />
      <div className={styles.text} data-part="text">
        <ByChartLabel>
          {(label) => (
            <ul role="list">
              {shapeInWords(shape, label).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </ByChartLabel>
      </div>
      <Drawing shape={shape} />
    </figure>
  );
}

function Caption({ id, shape, isUsual }: ChordChartProps & { id: string }) {
  const { bassNote, lowestFret } = shape;

  return (
    <figcaption className={styles.caption} id={id}>
      {isUsual ? (
        <div className={styles.usual}>Usual shape</div>
      ) : (
        <>
          {bassNote && (
            <div className={styles.bass}>
              <SpokenText
                shown={`${bassNote} in the bass`}
                spoken={`${noteInWords(bassNote)} in the bass,`}
              />
            </div>
          )}
          <div>From fret {lowestFret}</div>
        </>
      )}
    </figcaption>
  );
}

function Drawing({ shape: { strings, barres, lowestFret } }: { shape: ChordShape }) {
  const highestFret = Math.max(...strings.map(({ played }) => played?.fret ?? 0));
  const start = highestFret <= fewestRows ? 1 : lowestFret;
  const rows = Math.max(fewestRows, highestFret - start + 1);
  const rowOf = (fret: number) => (fret === 0 ? 0 : fret - start + 1);

  return (
    <div
      className={styles.drawing}
      data-part="drawing"
      aria-hidden="true"
      style={css({ "--rows": rows })}
    >
      {Array.from({ length: rows }, (_, row) => (
        <div className={styles.fret} data-part="fret" key={row} style={css({ "--row": row + 1 })} />
      ))}
      {strings.map(({ name }, string) => (
        <div
          className={styles.string}
          data-part="string"
          key={name}
          style={css({ "--string": string })}
        />
      ))}
      {start === 1 ? (
        <div className={styles.nut} data-part="nut" />
      ) : (
        <>
          <div className={styles.fret} style={css({ "--row": 0 })} />
          <div className={styles.startFret} data-part="start-fret" style={css({ "--row": 1 })}>
            {start}
          </div>
        </>
      )}
      {barres.map(({ fret, finger, from, to }) => (
        <div
          className={styles.barre}
          data-part="barre"
          key={finger}
          style={css({ "--row": rowOf(fret), "--from": from, "--to": to })}
        />
      ))}
      {strings.map(({ name, played }, string) =>
        played ? (
          <div
            className={styles.dot}
            data-part="dot"
            data-root={played.interval === "1" || undefined}
            data-open={played.fret === 0 || undefined}
            key={name}
            style={css({ "--string": string, "--row": rowOf(played.fret), ...colorsOf(played) })}
          />
        ) : (
          <svg
            className={styles.muted}
            data-part="muted"
            key={name}
            style={css({ "--string": string })}
            viewBox="0 0 10 10"
          >
            <path d="M0 0l10 10M10 0l-10 10" />
          </svg>
        ),
      )}
      {strings.map(
        ({ name, played }, string) =>
          played && (
            <div
              className={styles.label}
              data-part="label"
              key={name}
              style={css({ "--string": string, ...colorsOf(played) })}
            >
              <ByChartLabel>
                {(label) => {
                  const printed = printedLabel(played, label);
                  return (
                    printed && (
                      <div className={styles.printed} data-characters={printed.length}>
                        {printed}
                      </div>
                    )
                  );
                }}
              </ByChartLabel>
            </div>
          ),
      )}
    </div>
  );
}
