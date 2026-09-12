import { test, expect } from "@playwright/test";
test("tabs activate automatically and skip disabled tabs", async ({ page }) => {
  await page.goto("/component-checks/tabs");
  for (const framework of ["Astro", "React"]) {
    const root = page
      .getByRole("region", { name: framework })
      .locator('[data-example="main"]');
    const tabs = root.getByRole("tab");
    await tabs.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(2)).toBeFocused();
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await expect(root.getByRole("tabpanel")).toHaveText("Security settings");
    await page.keyboard.press("ArrowRight");
    await expect(tabs.first()).toBeFocused();
  }
});

test("Home and End keep tab and panel associations synchronized", async ({
  page,
}) => {
  await page.goto("/component-checks/tabs");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  for (const framework of ["Astro", "React"]) {
    const root = page
      .getByRole("region", { name: framework })
      .locator('[data-example="main"]');
    const tabs = root.getByRole("tab");
    await tabs.first().focus();
    await page.keyboard.press("End");
    await expect(tabs.last()).toBeFocused();
    const panel = root.getByRole("tabpanel");
    await expect(panel).toHaveAttribute(
      "id",
      (await tabs.last().getAttribute("aria-controls")) as string,
    );
    await page.keyboard.press("Home");
    await expect(tabs.first()).toBeFocused();
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await expect(tabs.last()).toHaveAttribute("tabindex", "-1");
  }
});
