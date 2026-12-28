import { expect, test, type Page } from "@playwright/test";

async function expectNoSidewaysScrolling(page: Page) {
  const sideways = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(sideways).toBe(0);
}

const title = (page: Page) => page.getByRole("heading", { level: 1 });
const notes = (page: Page) => page.getByRole("region", { name: "Notes" }).getByRole("listitem");

test("the C major page shows the chord's notes and fits the screen", async ({ page }) => {
  await page.goto("/");
  await expectNoSidewaysScrolling(page);
  await page.getByRole("link", { name: "C major", exact: true }).click();

  await expect(page).toHaveURL("/chords/c-major");
  await expect(page).toHaveTitle("C major chord");
  await expect(title(page)).toHaveText("C major");
  await expect(page.getByText("also called")).toHaveCount(0);

  await expect(notes(page)).toHaveText([/^C.*Root$/, /^E.*3/, /^G.*5/]);

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expectNoSidewaysScrolling(page);

  await page.getByRole("banner").getByRole("link", { name: "Guitar Reference" }).click();
  await expect(page).toHaveURL("/");
});

test("a sharp-name page links to its flat name, and back", async ({ page }) => {
  await page.goto("/chords/f-sharp-maj7");
  await expect(page).toHaveTitle("F#maj7 chord");
  await expect(title(page)).toContainText("F#maj7");
  await expect(title(page)).toHaveAccessibleName("F sharp major 7th");
  await expect(page.getByText("Major 7th, also called")).toBeVisible();

  await page.getByRole("link", { name: "G flat major 7th" }).click();
  await expect(page).toHaveURL("/chords/g-flat-maj7");
  await expect(title(page)).toHaveAccessibleName("G flat major 7th");
  await expectNoSidewaysScrolling(page);

  await page.getByRole("link", { name: "F sharp major 7th" }).click();
  await expect(page).toHaveURL("/chords/f-sharp-maj7");
});

test("symbols are spoken as words, and a double flat shows its simple name", async ({ page }) => {
  await page.goto("/chords/cdim7");

  await expect(notes(page).last()).toContainText("Bbb (A)");
  await expect(page.getByRole("region", { name: "Notes" })).toMatchAriaSnapshot(`
    - list:
      - listitem: C, Root
      - listitem: E flat, flat third
      - listitem: G flat, flat fifth
      - listitem: B double flat, A, double flat seventh
  `);
});

for (const [address, tabTitle] of [
  ["am7", "Am7 chord"],
  ["c-sharp-minor", "C# minor chord"],
  ["e7-sharp-9", "E7#9 chord"],
  ["b-flat-9", "Bb9 chord"],
  ["cm7-flat-5", "Cm7b5 chord"],
  ["b-sharp-dim7", "B#dim7 chord"],
] as const) {
  test(`/chords/${address} is the ${tabTitle}`, async ({ page }) => {
    await page.goto(`/chords/${address}`);
    await expect(page).toHaveTitle(tabTitle);
  });
}

test("a link preview names the chord and its notes", async ({ page }) => {
  await page.goto("/chords/c-sharp-m7");
  const preview = (property: string) => page.locator(`meta[property="og:${property}"]`);

  await expect(preview("title")).toHaveAttribute("content", "C#m7 chord");
  await expect(preview("description")).toHaveAttribute(
    "content",
    "C sharp minor 7th. Notes: C#, E, G#, B",
  );
  await expect(preview("image")).toHaveCount(0);
});

test("the home page links to all 348 chord pages, and each one opens", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const addresses = await page
    .getByRole("main")
    .getByRole("link")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));

  expect(new Set(addresses).size).toBe(348);
  const statuses = await Promise.all(
    addresses.map(async (address) => (await request.get(address)).status()),
  );
  expect(statuses.filter((status) => status !== 200)).toEqual([]);
});
