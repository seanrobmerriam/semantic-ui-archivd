import { test, expect } from "@playwright/test";
test("native validation and submission remain available", async ({ page }) => {
  await page.goto("/component-checks/form");
  for (const name of ["Astro", "React"]) {
    const region = page.getByRole("region", { name });
    const input = region.getByLabel("Email");
    expect(
      await input.evaluate((el: HTMLInputElement) => el.checkValidity()),
    ).toBe(false);
    await input.fill("a@example.com");
    expect(
      await region
        .locator("form")
        .first()
        .evaluate((el: HTMLFormElement) => new FormData(el).get("email")),
    ).toBe("a@example.com");
    await expect(region.locator("form").first()).toHaveAttribute(
      "method",
      "post",
    );
  }
});
