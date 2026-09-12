import { test, expect } from "@playwright/test";
test("single open accordion supports keyboard and disabled items", async ({
  page,
}) => {
  await page.goto("/component-checks/accordion");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  for (const framework of ["Astro", "React"]) {
    const root = page
      .getByRole("region", { name: framework })
      .locator('[data-example="single"]');
    await root.locator("summary").nth(1).focus();
    await page.keyboard.press("Enter");
    await expect(root.locator("details").nth(1)).toHaveAttribute("open", "");
    await expect(root.locator("details").first()).not.toHaveAttribute("open");
    await root.locator("summary").nth(2).focus();
    await page.keyboard.press("Space");
    await expect(root.locator("details").nth(2)).not.toHaveAttribute("open");
  }
});

test("multiple accordions preserve independent open items and instances", async ({
  page,
}) => {
  await page.goto("/component-checks/accordion");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    const multiple = region.locator('[data-example="multiple"]');
    await expect(multiple.locator("details[open]")).toHaveCount(2);
    await multiple.locator("summary").first().click();
    await expect(multiple.locator("details[open]")).toHaveCount(1);
    await expect(
      region.locator('[data-example="single"] details').first(),
    ).toHaveAttribute("open", "");
  }
});
