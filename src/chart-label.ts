/**
 * What the charts show: one setting for all of them, kept in the browser and never in the
 * address. It lives on the page's <html> element, where each component's styles read it, so
 * prebuilt charts can show the right version before any script of ours has loaded.
 */
export const chartLabels = ["fingers", "notes", "intervals"] as const;

export type ChartLabel = (typeof chartLabels)[number];

export const defaultChartLabel: ChartLabel = "fingers";

const storageKey = "chart-label";

/** Runs in the page's head, before anything is drawn, so the labels never flash. */
export const restoreChartLabelScript = `try {
  const label = localStorage.getItem("${storageKey}");
  if (${JSON.stringify(chartLabels)}.includes(label)) document.documentElement.dataset.chartLabel = label;
} catch {}`;

const listeners = new Set<() => void>();

export function subscribeToChartLabel(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function currentChartLabel(): ChartLabel {
  const current = document.documentElement.dataset.chartLabel;
  return chartLabels.find((label) => label === current) ?? defaultChartLabel;
}

export function chooseChartLabel(label: ChartLabel) {
  document.documentElement.dataset.chartLabel = label;
  try {
    localStorage.setItem(storageKey, label);
  } catch {
    // Storage is blocked or full. The choice still lasts until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}
