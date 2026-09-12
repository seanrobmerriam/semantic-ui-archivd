import { test, expect } from "@playwright/test";
const components = [
  "button",
  "card",
  "navbar",
  "input",
  "textarea",
  "form",
  "checkbox",
  "radio",
  "select",
  "modal",
  "dialog",
  "table",
  "alert",
  "message",
  "badge",
  "label",
  "breadcrumb",
  "pagination",
  "loader",
  "divider",
  "segment",
  "container",
  "grid",
  "header",
  "icon",
  "list",
  "statistic",
  "progress",
  "accordion",
  "tabs",
];
for (const width of [1280, 375]) {
  test(`all paired fixtures render without hydration errors or overflow at ${width}px`, async ({
    page,
  }, testInfo) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400)
        errors.push(`${response.status()}: ${response.url()}`);
    });
    for (const name of components) {
      await page.goto(`/component-checks/${name}`);
      await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
      for (const framework of ["Astro", "React"]) {
        await expect(
          page.getByRole("region", { name: framework, exact: true }),
        ).toBeVisible();
      }
      await page.evaluate(() => document.fonts.ready);
      expect(errors, `${name}: browser errors`).toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${name}: horizontal overflow`,
      ).toBe(true);
        await page.screenshot({
          path: testInfo.outputPath(`${name}.png`),
          fullPage: true,
        });
    }
  });
}
