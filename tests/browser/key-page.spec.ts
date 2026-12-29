import { expect, test, type Page } from "@playwright/test";
import { keyPages } from "../data/key-pages";
import { expectNoSidewaysScrolling } from "./sideways-scrolling";

const title = (page: Page) => page.getByRole("heading", { level: 1 });
const part = (page: Page, name: string) => page.getByRole("region", { name });

test("the C major key opens from the home page, with its parts in order", async ({ page }) => {
  await page.goto("/");
  await part(page, "Keys").getByRole("link", { name: "C major", exact: true }).click();

  await expect(page).toHaveURL("/keys/c-major");
  await expect(page).toHaveTitle("C major key");
  await expect(title(page)).toHaveText("C major");
  await expect(page.getByText("Also called")).toHaveCount(0);
  await expect(page.getByText("C D E F G A B", { exact: true })).toBeVisible();

  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Chords in the key",
    "Scales",
    "Related keys",
  ]);
  await expect(page.getByRole("heading", { level: 3 })).toHaveText([
    "Triads",
    "Sevenths",
    "Modes, same notes as C major",
  ]);
  await expect(part(page, "Related keys").getByRole("listitem")).toHaveText([
    /^A minor\s*Relative, same notes$/,
    /^C minor\s*Parallel, same root$/,
    /^G major\s*A fifth up, one note different$/,
    /^F major\s*A fifth down, one note different$/,
  ]);
  await expectNoSidewaysScrolling(page);
});

test("a key's chords are read as a number, then a name", async ({ page }) => {
  await page.goto("/keys/a-minor");

  await expect(page.getByRole("heading", { level: 3 })).toHaveText([
    "Triads",
    "Sevenths",
    "From harmonic minor",
  ]);
  await expect(part(page, "Chords in the key")).toMatchAriaSnapshot(`
    - heading "Triads" [level=3]
    - list:
      - listitem:
        - link "one, A minor"
      - listitem:
        - link "two, B diminished"
      - listitem:
        - link "three, C major"
      - listitem:
        - link "four, D minor"
      - listitem:
        - link "five, E minor"
      - listitem:
        - link "six, F major"
      - listitem:
        - link "seven, G major"
    - heading "Sevenths" [level=3]
    - list:
      - listitem:
        - link "one, A minor 7th"
      - listitem:
        - link "two, B half-diminished"
      - listitem:
        - link "three, C major 7th"
      - listitem:
        - link "four, D minor 7th"
      - listitem:
        - link "five, E minor 7th"
      - listitem:
        - link "six, F major 7th"
      - listitem:
        - link "seven, G dominant 7th"
    - heading "From harmonic minor" [level=3]
    - list:
      - listitem:
        - link "five, E major"
      - listitem:
        - link "five, E dominant 7th"
      - listitem:
        - link "seven, G sharp diminished"
      - listitem:
        - link "seven, G sharp diminished 7th"
  `);
  await expect(page.getByText("iiø7", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "seven, G sharp diminished", exact: true }).click();
  await expect(page).toHaveURL("/chords/g-sharp-dim");
});

test("names with no page show both names and lead to the usual one", async ({ page }) => {
  await page.goto("/keys/c-flat-major");
  await expect(title(page)).toHaveAccessibleName("C flat major");
  await expect(page.getByRole("link", { name: "B major", exact: true })).toHaveAttribute(
    "href",
    "/keys/b-major",
  );

  const chord = page.getByRole("link", { name: "four, F flat major, E major", exact: true });
  await expect(chord).toContainText("Fb (E)");
  await expect(chord).toHaveAttribute("href", "/chords/e-major");

  const scale = part(page, "Scales").getByRole("link", {
    name: "C flat major, B major",
    exact: true,
  });
  await expect(scale).toContainText("Cb major (B major)");
  await expect(scale).toHaveAttribute("href", "/scales/b-major");

  const key = part(page, "Related keys").getByRole("link", { name: "C flat minor, B minor" });
  await expect(key).toContainText("Cb minor (B minor)");
  await expect(key).toHaveAttribute("href", "/keys/b-minor");
  await expectNoSidewaysScrolling(page);
});

test("links use the name that suits the key", async ({ page }) => {
  await page.goto("/keys/f-sharp-major");

  await expect(page.getByRole("link", { name: "five, C sharp major" })).toHaveAttribute(
    "href",
    "/chords/c-sharp-major",
  );
  await expect(part(page, "Related keys").getByRole("link").first()).toHaveAttribute(
    "href",
    "/keys/d-sharp-minor",
  );
  await page.getByRole("link", { name: "G flat major" }).click();
  await expect(page).toHaveURL("/keys/g-flat-major");
});

test("a key's link preview names the key and its notes", async ({ page }) => {
  await page.goto("/keys/c-sharp-minor");
  const preview = (property: string) => page.locator(`meta[property="og:${property}"]`);

  await expect(page).toHaveTitle("C# minor key");
  await expect(preview("title")).toHaveAttribute("content", "C# minor key");
  await expect(preview("description")).toHaveAttribute(
    "content",
    "C sharp minor key. Notes: C#, D#, E, F#, G#, A, B",
  );
  await expect(preview("image")).toHaveCount(0);
});

for (const [from, to] of [
  ["g-sharp-major", "a-flat-major"],
  ["d-sharp-major", "e-flat-major"],
  ["a-sharp-major", "b-flat-major"],
  ["e-sharp-major", "f-major"],
  ["b-sharp-major", "c-major"],
  ["f-flat-major", "e-major"],
  ["d-flat-minor", "c-sharp-minor"],
  ["g-flat-minor", "f-sharp-minor"],
  ["c-flat-minor", "b-minor"],
  ["f-flat-minor", "e-minor"],
  ["e-sharp-minor", "f-minor"],
  ["b-sharp-minor", "c-minor"],
] as const) {
  test(`/keys/${from} permanently redirects to ${to}`, async ({ request }) => {
    const response = await request.get(`/keys/${from}`, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toBe(`/keys/${to}`);
  });
}

for (const address of ["f-double-sharp-major", "b-double-flat-major", "c-dorian", "h-major"]) {
  test(`/keys/${address} is not found`, async ({ request }) => {
    expect((await request.get(`/keys/${address}`)).status()).toBe(404);
  });
}

for (const width of [1024, 1199, 1200, 1280]) {
  test(`the seven chords share a row at ${width}px wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/keys/c-major");
    const tops = await part(page, "Chords in the key")
      .getByRole("list")
      .first()
      .getByRole("link")
      .evaluateAll((boxes) => boxes.map((box) => box.getBoundingClientRect().top));
    expect(tops).toHaveLength(7);
    expect(new Set(tops).size).toBe(1);
  });
}

for (const width of [360, 768, 1024, 1280]) {
  test(`every chord name fits its box at ${width}px wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const key of keyPages) {
      await page.goto(
        `/keys/${key.replace("#", "-sharp").replace(/^(.)b/, "$1-flat").replace(" ", "-").toLowerCase()}`,
      );
      await expect(page).toHaveTitle(`${key} key`);
      const spilling = await part(page, "Chords in the key")
        .getByRole("link")
        .evaluateAll((boxes) =>
          boxes.filter((box) => box.scrollWidth > box.clientWidth).map((box) => box.textContent),
        );
      expect(spilling, key).toEqual([]);
      await expectNoSidewaysScrolling(page);
    }
  });
}
