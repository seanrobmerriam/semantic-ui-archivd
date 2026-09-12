import { test, expect } from "@playwright/test";
test("breadcrumb retains ordering, current page, separators and external links", async ({
  page,
}) => {
  await page.goto("/component-checks/breadcrumb");
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    const nav = region.getByRole("navigation", {
      name: "Breadcrumb",
      exact: true,
    });
    await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    await expect(nav.locator('[aria-current="page"]')).toHaveText("Docs");
    await expect(nav.locator(".divider")).toHaveCount(1);
    await expect(nav.locator(".divider")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(
      region
        .getByRole("navigation", { name: "Single", exact: true })
        .locator(".divider"),
    ).toHaveCount(0);
    await expect(
      region
        .getByRole("navigation", { name: "Empty", exact: true })
        .locator(".section"),
    ).toHaveCount(0);
    await expect(
      region
        .getByRole("navigation", { name: "External", exact: true })
        .getByRole("link"),
    ).toHaveAttribute("rel", "noopener noreferrer");
  }
});
