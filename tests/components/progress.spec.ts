import { test, expect } from "@playwright/test";
import { normalizeProgress } from "../../src/components/Progress/progress.variants";
test("progress handles nonfinite and out-of-range values", () => {
  expect(normalizeProgress(-10)).toEqual({ max: 100, value: 0, percent: 0 });
  expect(normalizeProgress(200, 20)).toEqual({
    max: 20,
    value: 20,
    percent: 100,
  });
  expect(normalizeProgress(Infinity, 0)).toEqual({
    max: 100,
    value: undefined,
    percent: undefined,
  });
  expect(normalizeProgress(0)).toEqual({ max: 100, value: 0, percent: 0 });
});
test("progress exposes accessible values and reduces motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/component-checks/progress");
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    await expect(
      region.getByRole("progressbar", { name: "Upload" }),
    ).toHaveAttribute("aria-valuenow", "40");
    await expect(
      region.getByRole("progressbar", { name: "Negative" }),
    ).toHaveAttribute("aria-valuenow", "0");
    await expect(
      region.getByRole("progressbar", { name: "Overflow" }),
    ).toHaveAttribute("aria-valuenow", "100");
    const indeterminate = region.getByRole("progressbar", {
      name: "Indeterminate",
    });
    await expect(indeterminate).not.toHaveAttribute("aria-valuenow");
    await expect(indeterminate.locator(".bar")).toHaveCSS(
      "animation-name",
      "none",
    );
  }
});
