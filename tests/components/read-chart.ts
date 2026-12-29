import { JSDOM } from "jsdom";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

/** Reads a finished chart back off its HTML, as a guitarist or a screen reader user would. */

export type Label = "fingers" | "notes" | "intervals";
export const labels: Label[] = ["fingers", "notes", "intervals"];

export function renderFigures(element: ReactElement): Element[] {
  const { document } = new JSDOM(renderToStaticMarkup(element)).window;
  return [...document.querySelectorAll("figure")];
}

/** The text inside an element, without what one kind of reader never gets. */
function textFor(reader: "eyes" | "screen reader", element: Element): string {
  const copy = element.cloneNode(true) as Element;
  const skipped = reader === "eyes" ? '[class*="spoken"]' : '[aria-hidden="true"]';
  for (const part of copy.querySelectorAll(skipped)) part.remove();
  return copy.textContent.trim();
}

export function readCaption(figure: Element) {
  const caption = figure.querySelector("figcaption")!;
  return {
    namesTheChart: figure.getAttribute("aria-labelledby") === caption.id,
    shown: [...caption.children].map((line) => textFor("eyes", line)),
    spoken: [...caption.children].map((line) => textFor("screen reader", line)).join(" "),
  };
}

/** The version of some text that shows under a label. The stylesheet hides the others. */
function underLabel(element: Element, label: Label): Element {
  const versions = element.querySelectorAll(`[data-under-label="${label}"]`);
  if (versions.length !== 1) throw new Error(`${versions.length} versions under ${label}`);
  return versions[0]!;
}

export interface ReadString {
  fret: number | null;
  root?: boolean;
  label?: string;
}

export function readDrawing(figure: Element, label: Label) {
  const drawing = figure.querySelector('[data-part="drawing"]')!;
  const parts = (name: string) => [
    ...drawing.querySelectorAll<HTMLElement>(`[data-part="${name}"]`),
  ];
  // The numbers that place each part on the page, so this reads what is really drawn.
  const placed = (part: HTMLElement, name: string) => {
    const value = part.style.getPropertyValue(`--${name}`);
    if (value === "") throw new Error(`A part has no --${name}`);
    return Number(value);
  };

  const startNumber = parts("start-fret")[0]?.textContent;
  if (parts("nut").length + parts("start-fret").length !== 1) {
    throw new Error("A chart shows either the nut or its starting fret");
  }
  const start = startNumber === undefined ? 1 : Number(startNumber);
  const fretAt = (part: HTMLElement) => {
    const row = placed(part, "row");
    return row === 0 ? 0 : start + row - 1;
  };

  const strings = Array.from({ length: parts("string").length }, (_, string): ReadString => {
    const on = (name: string) => parts(name).filter((part) => placed(part, "string") === string);
    const [dots, crosses, printed] = [on("dot"), on("muted"), on("label")];
    if (dots.length + crosses.length !== 1) throw new Error(`String ${string} is unclear`);
    if (!dots[0]) return { fret: null };
    return {
      fret: fretAt(dots[0]),
      root: dots[0].hasAttribute("data-root"),
      label: printed[0] ? underLabel(printed[0], label).textContent : "",
    };
  });

  return {
    hiddenFromScreenReaders: drawing.getAttribute("aria-hidden") === "true",
    rows: parts("fret").length,
    start,
    strings,
    barres: parts("barre").map((barre) => ({
      fret: fretAt(barre),
      from: placed(barre, "from"),
      to: placed(barre, "to"),
    })),
  };
}

/** The lines a screen reader reads under a label. */
export function readLines(figure: Element, label: Label): string[] {
  const text = figure.querySelector('[data-part="text"]')!;
  return [...underLabel(text, label).querySelectorAll("li")].map((line) => line.textContent);
}
