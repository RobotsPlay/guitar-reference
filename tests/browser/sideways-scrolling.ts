import { expect, type Page } from "@playwright/test";

export async function expectNoSidewaysScrolling(page: Page) {
  const sideways = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(sideways).toBe(0);
}
