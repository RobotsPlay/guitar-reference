import { expect, test, type Page } from "@playwright/test";
import { expectNoSidewaysScrolling } from "./sideways-scrolling";

const title = (page: Page) => page.getByRole("heading", { level: 1 });
const notes = (page: Page) => page.getByRole("region", { name: "Notes" });

test("the C major scale opens from the home page and shows its notes", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("region", { name: "C scales" })
    .getByRole("link", { name: "C major", exact: true })
    .click();

  await expect(page).toHaveURL("/scales/c-major");
  await expect(page).toHaveTitle("C major scale");
  await expect(title(page)).toHaveText("C major");
  await expect(page.getByText("also called")).toHaveCount(0);
  await expect(page.getByText("Ionian")).toHaveCount(0);
  await expect(notes(page).getByRole("listitem")).toHaveText([
    /^C.*Root$/,
    /^D.*2/,
    /^E.*3/,
    /^F.*4/,
    /^G.*5/,
    /^A.*6/,
    /^B.*7/,
  ]);
  await expect(notes(page).getByRole("paragraph")).toHaveCount(0);
  await expectNoSidewaysScrolling(page);
});

test("a sharp-name scale links to its flat name, and back", async ({ page }) => {
  await page.goto("/scales/c-sharp-dorian");
  await expect(page).toHaveTitle("C# Dorian scale");
  await expect(title(page)).toContainText("C# Dorian");
  await expect(title(page)).toHaveAccessibleName("C sharp Dorian");
  await expect(page.getByText("Also called")).toBeVisible();

  await page.getByRole("link", { name: "D flat Dorian" }).click();
  await expect(page).toHaveURL("/scales/d-flat-dorian");
  await expect(title(page)).toHaveAccessibleName("D flat Dorian");

  await page.getByRole("link", { name: "C sharp Dorian" }).click();
  await expect(page).toHaveURL("/scales/c-sharp-dorian");
});

test("a scale's symbols are spoken as words", async ({ page }) => {
  await page.goto("/scales/e-flat-locrian");

  await expect(notes(page)).toContainText("Bbb (A)");
  await expect(notes(page)).toMatchAriaSnapshot(`
    - list:
      - listitem: E flat, Root
      - listitem: F flat, flat second
      - listitem: G flat, flat third
      - listitem: A flat, fourth
      - listitem: B double flat, A, flat fifth
      - listitem: C flat, flat sixth
      - listitem: D flat, flat seventh
  `);

  await page.goto("/scales/f-lydian");
  await expect(notes(page).getByRole("listitem").nth(3)).toContainText("sharp fourth");
});

test("a melodic minor page says how it is played, under its notes", async ({ page }) => {
  await page.goto("/scales/g-sharp-melodic-minor");

  await expect(notes(page).getByRole("paragraph")).toHaveText(
    "Played the same going up and down. In classical music, it comes down as natural minor.",
  );
  await expectNoSidewaysScrolling(page);
});

for (const [address, tabTitle] of [
  ["a-dorian", "A Dorian scale"],
  ["c-sharp-natural-minor", "C# natural minor scale"],
  ["e-flat-blues", "Eb blues scale"],
  ["b-flat-major-pentatonic", "Bb major pentatonic scale"],
] as const) {
  test(`/scales/${address} is the ${tabTitle}`, async ({ page }) => {
    await page.goto(`/scales/${address}`);
    await expect(page).toHaveTitle(tabTitle);
  });
}

test("a scale's link preview names the scale and its notes", async ({ page }) => {
  await page.goto("/scales/c-sharp-dorian");
  const preview = (property: string) => page.locator(`meta[property="og:${property}"]`);

  await expect(preview("title")).toHaveAttribute("content", "C# Dorian scale");
  await expect(preview("description")).toHaveAttribute(
    "content",
    "C sharp Dorian scale. Notes: C#, D#, E, F#, G#, A#, B",
  );
  await expect(preview("image")).toHaveCount(0);
});

for (const [address, sentence, keyAddress] of [
  ["d-dorian", "C major, which has the same notes as D Dorian.", "/keys/c-major"],
  ["a-blues", "A minor, the key on the same root.", "/keys/a-minor"],
  ["d-flat-natural-minor", "Db minor (C# minor), the key on the same root.", "/keys/c-sharp-minor"],
] as const) {
  test(`/scales/${address} links to its key after its notes`, async ({ page }) => {
    await page.goto(`/scales/${address}`);
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Notes", "Its key"]);

    const itsKey = page.getByRole("region", { name: "Its key" });
    // What is seen, without the words that only screen readers get.
    const seen = await itsKey.getByRole("paragraph").evaluate((paragraph) => {
      const copy = paragraph.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("[aria-hidden] + span").forEach((spoken) => spoken.remove());
      return copy.textContent;
    });
    expect(seen).toBe(sentence);
    await expect(itsKey.getByRole("link")).toHaveAttribute("href", keyAddress);
    await expectNoSidewaysScrolling(page);
  });
}
