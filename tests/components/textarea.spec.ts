import { test, expect } from "@playwright/test";
test("textarea escapes initial text, edits and resets natively", async ({
  page,
}) => {
  await page.goto("/component-checks/textarea");
  for (const name of ["Astro", "React"]) {
    const r = page.getByRole("region", { name });
    const control = r.getByLabel("Notes");
    await expect(control).toHaveValue("First line\n<script>escaped</script>");
    await control.fill("Edited\ntext");
    expect(
      await r
        .locator("form")
        .evaluate((el: HTMLFormElement) => new FormData(el).get("notes")),
    ).toBe("Edited\ntext");
    await r.getByRole("button", { name: "Reset" }).click();
    await expect(control).toHaveValue("First line\n<script>escaped</script>");
    await expect(r.getByLabel("Disabled")).toBeDisabled();
  }
});
