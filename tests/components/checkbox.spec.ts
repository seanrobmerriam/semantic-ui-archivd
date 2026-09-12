import { test, expect } from "@playwright/test";
test("checkbox keyboard, label and reset use native state", async ({
  page,
}) => {
  await page.goto("/component-checks/checkbox");
  for (const name of ["Astro", "React"]) {
    const region = page.getByRole("region", { name });
    const input = region.getByLabel("Accept terms");
    await input.focus();
    await page.keyboard.press("Space");
    await expect(input).toBeChecked();
    expect(
      await region
        .locator("form")
        .evaluate((el: HTMLFormElement) => new FormData(el).get("terms")),
    ).toBe("on");
    await region.getByText("Accept terms", { exact: true }).click();
    await expect(input).not.toBeChecked();
    await input.check();
    await region.getByRole("button", { name: "Reset" }).click();
    await expect(input).not.toBeChecked();
    await expect(region.getByLabel("Disabled")).toBeDisabled();
  }
});
