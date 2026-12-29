import { expect, test, type Page } from "@playwright/test";
import { expectNoSidewaysScrolling } from "./sideways-scrolling";

const shapes = (page: Page) => page.getByRole("region", { name: "Shapes" });
const charts = (page: Page) => shapes(page).getByRole("figure");
const option = (page: Page, name: string) => page.getByRole("radio", { name });
const lines = (page: Page, chart: number) => charts(page).nth(chart).getByRole("listitem");

const samplePages = [
  "c-major",
  "f-major",
  "g-major",
  "d-major",
  "a-minor",
  "e-minor",
  "cdim7",
  "b-sharp-dim7",
  "fsus2",
  // High frets, two-digit starting frets and an open string beside them.
  "e5",
  "dm7-flat-5",
  "f-sharp-m7",
  "am9",
  // The longest labels: #9, #5, and sharps or flats on neighboring strings.
  "c-sharp-5",
  "e7-sharp-9",
  "d-sharp-7-sharp-9",
  "g-flat-maj9",
  "c-sharp-aug",
];

test("each chart is announced by its caption and read string by string", async ({ page }) => {
  await page.goto("/chords/c-major");
  await expect(charts(page)).toHaveCount(4);

  await expect(charts(page).first()).toMatchAriaSnapshot(`
    - figure "Usual shape":
      - text: Usual shape
      - list:
        - /children: equal
        - listitem: low E string, not played
        - listitem: A string, fret 3, finger 3
        - listitem: D string, fret 2, finger 2
        - listitem: G string, open
        - listitem: B string, fret 1, finger 1
        - listitem: high E string, open
  `);
  await expect(charts(page).last()).toHaveAccessibleName("G in the bass, From fret 5");
});

test("the chosen label applies to every chart and is remembered", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    // The site has no icon yet, and browsers ask for one.
    const missingIcon = message.location().url.endsWith("/favicon.ico");
    if (message.type() === "error" && !missingIcon) errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/chords/c-major");
  await expect(option(page, "Fingers")).toBeChecked();
  await expect(page.getByText("Finger numbers are suggestions")).toBeVisible();

  await option(page, "Intervals").check();
  await expect(lines(page, 0).nth(1)).toHaveText("A string, fret 3, Root");
  await expect(lines(page, 3).last()).toHaveText("high E string, fret 8, Root");
  await expect(page.getByText("Finger numbers are suggestions")).toBeHidden();
  await expect(page).toHaveURL("/chords/c-major");

  await page.reload();
  await expect(option(page, "Intervals")).toBeChecked();
  await expect(lines(page, 0).nth(1)).toHaveText("A string, fret 3, Root");

  await page.goto("/chords/b-sharp-dim7");
  await expect(option(page, "Intervals")).toBeChecked();
  await page.getByRole("link", { name: "C diminished 7th" }).click();
  await expect(page).toHaveURL("/chords/cdim7");
  await expect(option(page, "Intervals")).toBeChecked();
  await expect(lines(page, 0).nth(2)).toHaveText("A string, fret 3, Root");

  expect(errors).toEqual([]);
});

test("the remembered label is there before the page's scripts, so it never flashes", async ({
  page,
}) => {
  await page.goto("/chords/c-major");
  await option(page, "Notes").check();

  await page.route("**/*.js*", (route) => route.abort());
  await page.reload();
  await expect(lines(page, 0).nth(1)).toHaveText("A string, fret 3, C");
  const backgrounds = await page
    .locator("label")
    .evaluateAll((options) => options.map((label) => getComputedStyle(label).backgroundColor));
  expect(backgrounds[1]).not.toBe(backgrounds[0]);
  expect(backgrounds[2]).toBe(backgrounds[0]);
});

test("the switch works from the keyboard and keeps focus", async ({ page }) => {
  await page.goto("/chords/c-major");
  await option(page, "Fingers").focus();
  await page.keyboard.press("ArrowRight");
  await expect(option(page, "Notes")).toBeFocused();
  await expect(option(page, "Notes")).toBeChecked();
  await expect(lines(page, 0).nth(1)).toHaveText("A string, fret 3, C");

  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(option(page, "Notes")).toBeFocused();
});

test("the switch stays at the top while the charts scroll", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 400 });
  await page.goto("/chords/c-major");
  await charts(page).last().scrollIntoViewIfNeeded();
  const top = await page
    .getByRole("group", { name: "Chart labels" })
    .evaluate((group) => group.parentElement!.getBoundingClientRect().top);
  expect(top).toBe(0);
});

test("every chord page shows its charts, the usual shape first", async ({ page }) => {
  await page.goto("/chords/am7");
  await expect(charts(page).first()).toHaveAccessibleName("Usual shape");
  await expect(lines(page, 0)).toHaveText([
    "low E string, not played",
    "A string, open",
    "D string, fret 2, finger 2",
    "G string, open",
    "B string, fret 1, finger 1",
    "high E string, open",
  ]);
});

test("charts are two across on a phone and four on a laptop", async ({ page }) => {
  await page.goto("/chords/f-major");
  const tops = await charts(page).evaluateAll((figures) =>
    figures.map((figure) => figure.getBoundingClientRect().top),
  );
  const inFirstRow = tops.filter((top) => top === tops[0]).length;
  expect(inFirstRow).toBe(test.info().project.name === "phone" ? 2 : 4);
});

for (const width of [320, 360, 390, 768, 1280]) {
  test(`nothing on a chart touches at ${width}px wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const address of samplePages) {
      await page.goto(`/chords/${address}`);
      for (const label of ["Fingers", "Notes", "Intervals"]) {
        await option(page, label).check();
        await expectNoSidewaysScrolling(page);
        expect(await page.evaluate(findCrowding), `${address}, ${label}`).toEqual([]);
      }
    }
  });
}

/** Measures every chart as drawn, and lists whatever touches or is unevenly spaced. */
function findCrowding(): string[] {
  const problems: string[] = [];

  document.querySelectorAll("figure").forEach((figure, chart) => {
    const column = figure.getBoundingClientRect();
    const boxes = (name: string) =>
      [...figure.querySelectorAll(`[data-part="${name}"]`)].map((part) => {
        const { left, right, top, bottom } = part.getBoundingClientRect();
        return { left, right, top, bottom, middle: (left + right) / 2 };
      });
    type Box = ReturnType<typeof boxes>[number];
    const report = (problem: string) => problems.push(`chart ${chart}: ${problem}`);
    const overlap = (a: Box, b: Box) =>
      a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const contains = (outer: Box, inner: Box) =>
      outer.left < inner.left &&
      outer.right > inner.right &&
      outer.top < inner.top &&
      outer.bottom > inner.bottom;

    const strings = boxes("string");
    const gaps = strings.slice(1).map(({ middle }, index) => middle - strings[index]!.middle);
    if (Math.max(...gaps) - Math.min(...gaps) > 0.1) report(`uneven strings ${gaps}`);

    const [dots, barres] = [boxes("dot"), boxes("barre")];
    const lines = [...boxes("fret"), ...boxes("nut")];
    const notes = [...dots, ...boxes("muted")];
    for (const line of lines) {
      if (notes.some((note) => overlap(note, line))) report("a note touches a fret");
      if (barres.some((barre) => overlap(barre, line))) report("a barre touches a fret");
    }
    for (const barre of barres) {
      for (const dot of dots) {
        if (overlap(barre, dot) && !contains(barre, dot)) report("a dot touches a barre outline");
      }
    }
    const labels = [...figure.querySelectorAll('[data-part="label"]')].map((part) => {
      const { left, right } = part.getBoundingClientRect();
      return { left, right };
    });
    labels.slice(1).forEach((label, index) => {
      if (label.left < labels[index]!.right + 1) report("two labels touch");
    });
    const everything = [...notes, ...barres, ...labels, ...boxes("start-fret")];
    if (everything.some(({ left, right }) => left < column.left || right > column.right)) {
      report("wider than its column");
    }
    if (
      boxes("start-fret").some((number) => [...dots, ...barres].some((b) => overlap(b, number)))
    ) {
      report("the starting fret touches a note");
    }
  });
  return problems;
}
