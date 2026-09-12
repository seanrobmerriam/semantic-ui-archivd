import { test, expect } from "@playwright/test";
test("native radio groups support arrows and reset", async ({ page }) => {
  await page.goto("/component-checks/radio");
  for (const name of ["Astro", "React"]) {
    const r = page.getByRole("region", { name });
    await r.getByLabel("Small", { exact: true }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(r.getByLabel("Large", { exact: true })).toBeChecked();
    expect(
      await r
        .locator("form")
        .evaluate((el: HTMLFormElement) => new FormData(el).getAll("size")),
    ).toEqual(["large"]);
    await r.getByRole("button", { name: "Reset" }).click();
    await expect(r.getByLabel("Small", { exact: true })).toBeChecked();
  }
});
