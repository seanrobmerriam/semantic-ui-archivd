import { test, expect } from "@playwright/test";
test("modal uses native top layer and restores focus after Escape", async ({
  page,
}) => {
  await page.goto("/component-checks/modal");
  for (const framework of ["Astro", "React"]) {
    const root = page.getByRole("region", { name: framework });
    const trigger = root.getByRole("button", {
      name: "Open help",
      exact: true,
    });
    await trigger.click();
    const dialog = root.getByRole("dialog", { name: "Help", exact: true });
    await expect(dialog).toBeVisible();
    expect(await dialog.evaluate((el) => el.matches(":modal"))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).not.toBeVisible();
  }
});

test("modal contains focus, honors backdrop policy, and keeps instances independent", async ({
  page,
}) => {
  await page.goto("/component-checks/modal");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  for (const framework of ["Astro", "React"]) {
    const root = page.getByRole("region", { name: framework });
    await root.getByRole("button", { name: "Open help", exact: true }).click();
    const help = root.getByRole("dialog", { name: "Help", exact: true });
    await help.getByRole("button", { name: "Close", exact: true }).focus();
    await page.keyboard.press("Tab");
    expect(
      await help.evaluate((el) => document.activeElement === document.body || el.contains(document.activeElement)),
    ).toBe(true);
    await page.mouse.click(2, 2);
    await expect(help).not.toBeVisible();
    await root
      .getByRole("button", { name: "Open second", exact: true })
      .click();
    const second = root.getByRole("dialog", { name: "Second", exact: true });
    await expect(second).toBeVisible();
    await expect(help).not.toBeVisible();
    await page.mouse.click(2, 2);
    await expect(second).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(second).not.toBeVisible();
  }
});

test("Astro modal reconnects with one event listener per instance", async ({
  page,
}) => {
  await page.goto("/component-checks/modal");
  const root = page.getByRole("region", { name: "Astro" });
  await root
    .locator("asu-modal")
    .first()
    .evaluate((element) => {
      const parent = element.parentElement!;
      element.remove();
      parent.append(element);
      const dialog = element.querySelector("dialog")!;
      dialog.dataset.events = "0";
      dialog.addEventListener("asu:openchange", () => {
        dialog.dataset.events = String(Number(dialog.dataset.events) + 1);
      });
    });
  await root.getByRole("button", { name: "Open help", exact: true }).click();
  const dialog = root.getByRole("dialog", { name: "Help", exact: true });
  await expect(dialog).toHaveAttribute("data-events", "1");
  await page.keyboard.press("Escape");
  await expect(root.locator("#astro-help")).toHaveAttribute("data-events", "2");
});

test("React defaultOpen uses the top layer and unmount restores trigger focus", async ({
  page,
}) => {
  await page.goto("/component-checks/modal");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  const trigger = page.getByRole("button", {
    name: "Open uncontrolled",
    exact: true,
  });
  await trigger.click();
  const dialog = page.getByRole("dialog", {
    name: "Uncontrolled",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.matches(":modal"))).toBe(true);
  await dialog.getByRole("button", { name: "Unmount modal" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});
