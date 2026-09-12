import { test, expect } from "@playwright/test";
test("cards retain content hierarchy, empty regions and external anchor attributes", async ({
  page,
}) => {
  await page.goto("/component-checks/card");
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    const card = region.locator('[data-example="full"]');
    await expect(card.locator(":scope > .content > .header")).toHaveText(
      "Account",
    );
    await expect(card.locator(":scope > .content > .meta")).toHaveText(
      "Updated today",
    );
    await expect(card.locator(":scope > .content > .description")).toHaveText(
      "Account overview",
    );
    await expect(card.locator(":scope > .extra.content")).toHaveText(
      "Extra information",
    );
    await expect(region.getByTestId("empty").locator(":scope > *")).toHaveCount(
      0,
    );
    await expect(
      region.getByRole("link", { name: "External" }),
    ).toHaveAttribute("download", "report");
    await expect(
      region.getByRole("link", { name: "External" }),
    ).toHaveAttribute("target", "_blank");
    await expect(
      region.getByRole("link", { name: "Override" }),
    ).toHaveAttribute("target", "_self");
    await expect(
      region.getByRole("link", { name: "Override" }),
    ).toHaveAttribute("rel", "author");
  }
});
