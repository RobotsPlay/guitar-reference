import { expect, test } from "@playwright/test";

test("the C major page shows the chord's notes and fits the screen", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "C major" }).click();

  await expect(page).toHaveURL("/chords/c-major");
  await expect(page).toHaveTitle("C major chord");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("C major");

  const notes = page.getByRole("region", { name: "Notes" }).getByRole("listitem");
  await expect(notes).toHaveText([/^C\s*Root$/, /^E\s*3$/, /^G\s*5$/]);

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  const sideways = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(sideways).toBe(0);

  await page.getByRole("banner").getByRole("link", { name: "Guitar Reference" }).click();
  await expect(page).toHaveURL("/");
});
