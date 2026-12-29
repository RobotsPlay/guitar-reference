import { expect, test } from "@playwright/test";

test("the home page links to every chord, scale and key page, and each one opens", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const addresses = await page
    .getByRole("main")
    .getByRole("link")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));

  const different = [...new Set(addresses)];
  expect(different.filter((address) => address.startsWith("/chords/"))).toHaveLength(348);
  expect(different.filter((address) => address.startsWith("/scales/"))).toHaveLength(204);
  expect(different.filter((address) => address.startsWith("/keys/"))).toHaveLength(30);
  expect(different).toHaveLength(582);

  const statuses = await Promise.all(
    different.map(async (address) => (await request.get(address)).status()),
  );
  expect(statuses.filter((status) => status !== 200)).toEqual([]);
});

test("keys come first, then each root's chords and scales", async ({ page }) => {
  await page.goto("/");
  const headings = page.getByRole("heading", { level: 2 });

  await expect(headings.nth(0)).toHaveAccessibleName("Keys");
  await expect(headings.nth(1)).toHaveAccessibleName("C chords");
  await expect(headings.nth(2)).toHaveAccessibleName("C scales");
  await expect(headings.nth(3)).toHaveAccessibleName("C sharp chords");
  await expect(headings.nth(4)).toHaveAccessibleName("C sharp scales");
  // Cb, E# and B# have chord pages only.
  await expect(page.getByRole("heading", { name: "C flat scales" })).toHaveCount(0);
});
