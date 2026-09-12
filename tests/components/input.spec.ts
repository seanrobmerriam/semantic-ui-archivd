import { test, expect } from "@playwright/test";
test("input native attributes and accessible states target control", async ({
  page,
}) => {
  await page.goto("/component-checks/input");
  for (const name of ["Astro", "React"]) {
    const r = page.getByRole("region", { name });
    await r.getByLabel("Email").fill("person@example.com");
    expect(
      await r
        .locator("form")
        .evaluate((el: HTMLFormElement) => new FormData(el).get("email")),
    ).toBe("person@example.com");
    await expect(r.getByLabel("Busy")).toHaveAttribute("aria-busy", "true");
    await expect(r.getByLabel("Busy")).toHaveAttribute("aria-invalid", "true");
    await expect(r.getByLabel("Busy")).toHaveAttribute("size", "12");
    await expect(r.getByLabel("Disabled")).toBeDisabled();
  }
});
