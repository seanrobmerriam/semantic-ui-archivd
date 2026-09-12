import { test, expect } from "@playwright/test";
test("navigation labels, direct item structure, keyboard focus and mobile stacking", async ({
  page,
}) => {
  await page.goto("/component-checks/navbar");
  for (const framework of ["Astro", "React"]) {
    const nav = page
      .getByRole("region", { name: framework })
      .getByRole("navigation", { name: "Primary navigation" });
    await expect(
      nav.locator(":scope > a.item").filter({ hasText: "Home" }),
    ).toHaveAttribute("aria-current", "page");
    await nav.getByRole("link", { name: "Home", exact: true }).focus();
    await expect(
      nav.getByRole("link", { name: "Home", exact: true }),
    ).toBeFocused();
  }
  await page.setViewportSize({ width: 375, height: 800 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= 375),
  ).toBe(true);
});
