import { test, expect } from "@playwright/test";
test("select validates placeholder, multiple values and reset", async ({
  page,
}) => {
  await page.goto("/component-checks/select");
  for (const name of ["Astro", "React"]) {
    const r = page.getByRole("region", { name });
    const select = r.getByLabel("Size", { exact: true });
    expect(
      await select.evaluate((el: HTMLSelectElement) => el.checkValidity()),
    ).toBe(false);
    await select.selectOption("lg");
    await expect(select).toHaveValue("lg");
    await r.getByLabel("Multiple").selectOption(["one", "two"]);
    expect(
      await r
        .locator("form")
        .evaluate((el: HTMLFormElement) => new FormData(el).getAll("many")),
    ).toEqual(["one", "two"]);
    await r.getByRole("button", { name: "Reset" }).click();
    await expect(r.getByLabel("Multiple")).toHaveValues(["one"]);
    await expect(select.locator('option[value="xxl"]')).toBeDisabled();
  }
});
