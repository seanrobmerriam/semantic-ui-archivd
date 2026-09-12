import { test, expect } from "@playwright/test";
import {
  paginationItems,
  paginationBounds,
} from "../../src/components/Pagination/pagination.variants";
test("pagination clamps inputs and uses bounded distinct gaps", () => {
  expect(paginationItems(5000, 10000)).toEqual([
    1,
    "ellipsis-start",
    4999,
    5000,
    5001,
    "ellipsis-end",
    10000,
  ]);
  expect(paginationItems(1, 0)).toEqual([]);
  expect(paginationItems(1, 1)).toEqual([1]);
  expect(paginationBounds(Infinity, 10)).toEqual({ page: 1, total: 10 });
  expect(paginationBounds(-2, 10.9)).toEqual({ page: 1, total: 10 });
  expect(paginationBounds(999, 10)).toEqual({ page: 10, total: 10 });
});
test("pagination boundary links do not navigate and current page is identified", async ({
  page,
}) => {
  await page.goto("/component-checks/pagination");
  for (const framework of ["Astro", "React"]) {
    const region = page.getByRole("region", { name: framework });
    const first = region.getByRole("navigation", {
      name: "First",
      exact: true,
    });
    await expect(first.locator("a").first()).not.toHaveAttribute("href");
    await expect(first.locator("a").first()).toHaveAttribute("tabindex", "-1");
    await expect(
      first.getByRole("link", { name: "Page 1", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      region
        .getByRole("navigation", { name: "Pagination", exact: true })
        .getByRole("link", { name: "Next" }),
    ).toHaveAttribute("href", "/items?page=3");
    await expect(
      region
        .getByRole("navigation", { name: "Empty", exact: true })
        .locator("a"),
    ).toHaveCount(0);
  }
});

test("pagination safely bounds very large finite totals", () => {
  const items = paginationItems(1e100, 1e100);
  expect(items.at(-1)).toBe(Number.MAX_SAFE_INTEGER);
  expect(items.length).toBeLessThan(10);
});
