import { test, expect } from "@playwright/test";
test("disabled links cannot navigate in either renderer", async ({ page }) => {
  await page.goto("/component-checks/button");
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    const link = region.locator("a").filter({ hasText: /^Blocked$/ });
    await expect(link).not.toHaveAttribute("href");
    await expect(link).toHaveAttribute("aria-disabled", "true");
    await expect(link).toHaveAttribute("tabindex", "-1");
  }
});
test("enabled buttons preserve caller tab order", async ({ page }) => {
  await page.goto("/component-checks/button");
  for (const framework of ["Astro", "React"]) {
    await expect(
      page
        .getByRole("region", { name: framework })
        .getByRole("button", { name: "Enabled" }),
    ).toHaveAttribute("tabindex", "3");
  }
});

test("loading links block navigation and enabled anchors retain native attributes", async ({
  page,
}) => {
  await page.goto("/component-checks/button");
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    await expect(
      region.locator("a").filter({ hasText: /^Saving$/ }),
    ).not.toHaveAttribute("href");
    await expect(
      region.locator("a").filter({ hasText: /^Saving$/ }),
    ).toHaveAttribute("aria-busy", "true");
    await expect(
      region.getByRole("link", { name: "Local", exact: true }),
    ).toHaveAttribute("tabindex", "2");
    await expect(
      region.getByRole("link", { name: "Download", exact: true }),
    ).toHaveAttribute("download", "report.txt");
    await expect(
      region.getByRole("link", { name: "External", exact: true }),
    ).toHaveAttribute("target", "_blank");
    await expect(
      region.getByRole("link", { name: "External", exact: true }),
    ).toHaveAttribute("rel", "noopener noreferrer");
    await expect(
      region.getByRole("link", { name: "Override", exact: true }),
    ).toHaveAttribute("target", "_self");
    await expect(
      region.getByRole("link", { name: "Override", exact: true }),
    ).toHaveAttribute("rel", "author");
  }
});
test("disabled anchor callbacks cannot activate", async ({ page }) => {
  await page.goto("/component-checks/button");
  await page
    .locator('astro-island[component-export="default"]')
    .evaluateAll(async (islands) => {
      await Promise.all(
        islands.map((island) =>
          island.hasAttribute("ssr")
            ? new Promise((resolve) =>
                island.addEventListener("astro:hydrate", resolve, {
                  once: true,
                }),
              )
            : Promise.resolve(),
        ),
      );
    });
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    await region
      .getByTestId("event-blocked")
      .evaluate((el: HTMLElement) => el.click());
    await expect(region.getByLabel("Clicks")).toHaveText("0");
  }
});
test("only explicit submit buttons submit a form", async ({ page }) => {
  await page.goto("/component-checks/button");
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    await region.locator("form").evaluate((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        form.dataset.submitted = "yes";
      });
    });
    await region.getByRole("button", { name: "Default action" }).click();
    await expect(region.locator("form")).not.toHaveAttribute("data-submitted");
    await region.getByRole("button", { name: "Submit", exact: true }).click();
    await expect(region.locator("form")).toHaveAttribute(
      "data-submitted",
      "yes",
    );
  }
});
