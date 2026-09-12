import { test, expect } from "@playwright/test";
test("confirmation focuses Cancel and only confirms once", async ({ page }) => {
  await page.goto("/component-checks/dialog");
  for (const framework of ["Astro", "React"]) {
    const root = page.getByRole("region", { name: framework });
    await root
      .getByRole("button", { name: "Remove item", exact: true })
      .click();
    const dialog = root.getByRole("dialog");
    await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
    await dialog.getByRole("button", { name: "Cancel" }).click();
    await expect(root.getByRole("status")).toHaveText("0 confirmations");
    await root
      .getByRole("button", { name: "Remove item", exact: true })
      .click();
    await dialog.getByRole("button", { name: "Confirm" }).click();
    await expect(root.getByRole("status")).toHaveText("1 confirmations");
    await expect(dialog).not.toBeVisible();
  }
});

test("confirmation associates its description and Escape returns focus without confirming", async ({
  page,
}) => {
  await page.goto("/component-checks/dialog");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  for (const framework of ["Astro", "React"]) {
    const root = page.getByRole("region", { name: framework });
    const trigger = root.getByRole("button", {
      name: "Remove item",
      exact: true,
    });
    await trigger.click();
    const dialog = root.getByRole("dialog");
    await expect(dialog).toHaveAccessibleDescription(
      "Permanently delete this item.",
    );
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await expect(root.getByRole("status")).toHaveText("0 confirmations");
  }
});
