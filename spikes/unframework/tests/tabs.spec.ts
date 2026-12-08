import { expect, test, type Locator, type Page } from "@playwright/test";

// One Tabs source compiled to three targets. Astro's output is static, so the Astro section wraps
// it in the hand-written <asu-tabs> element; React and Vue use their own runtimes.
const frameworks = ["astro", "react", "vue"] as const;
const examples = ["tabs-basic", "tabs-default", "tabs-controlled", "tabs-slot"] as const;

const section = (page: Page, framework: string): Locator =>
  page.locator(`section[data-framework="${framework}"]`);

const example = (page: Page, framework: string, id: string): Locator =>
  section(page, framework).getByTestId(id);

const tab = (scope: Locator, name: string) => scope.getByRole("tab", { name, exact: true });

/** The visible panel's accessible name: what a user sees as the active tab's content. */
const visiblePanels = (scope: Locator) => scope.getByRole("tabpanel");

async function load(page: Page) {
  await page.goto("/tabs/");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  // <asu-tabs> has upgraded every Astro instance.
  await expect(section(page, "astro").locator(".tabs:not([data-enhanced])")).toHaveCount(0);
}

test.beforeEach(async ({ page, javaScriptEnabled }) => {
  if (javaScriptEnabled) await load(page);
});

test("renders without browser errors or duplicate ids", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") errors.push(message.text());
  });
  await load(page);
  expect(errors).toEqual([]);

  const ids = await page.locator("[id]").evaluateAll((elements) => elements.map((element) => element.id));
  expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
});

test("every target produces the same accessibility tree", async ({ page }) => {
  for (const id of examples) {
    const reference = await example(page, "astro", id).ariaSnapshot();
    expect(reference).toContain("tablist");
    for (const framework of frameworks) {
      expect(await example(page, framework, id).ariaSnapshot(), `${framework} ${id}`).toBe(reference);
    }
  }
});

for (const framework of frameworks) {
  test.describe(framework, () => {
    test("initial selection: first enabled, defaultValue and value", async ({ page }) => {
      await expect(tab(example(page, framework, "tabs-basic"), "Overview")).toHaveAttribute("aria-selected", "true");
      await expect(tab(example(page, framework, "tabs-default"), "Security")).toHaveAttribute("aria-selected", "true");
      await expect(tab(example(page, framework, "tabs-controlled"), "Settings")).toHaveAttribute("aria-selected", "true");
      for (const id of examples) await expect(visiblePanels(example(page, framework, id))).toHaveCount(1);
    });

    test("tabs and panels are associated both ways", async ({ page }) => {
      const scope = example(page, framework, "tabs-basic");
      const overview = tab(scope, "Overview");
      const panelId = await overview.getAttribute("aria-controls");
      const panel = scope.locator(`#${panelId}`);
      await expect(panel).toHaveAttribute("role", "tabpanel");
      await expect(panel).toHaveAttribute("aria-labelledby", (await overview.getAttribute("id"))!);
      await expect(scope.getByRole("tabpanel", { name: "Overview" })).toHaveText("Account summary.");
    });

    test("click selects a tab; disabled tabs can't be selected", async ({ page }) => {
      const scope = example(page, framework, "tabs-basic");
      await tab(scope, "Settings").click();
      await expect(tab(scope, "Settings")).toHaveAttribute("aria-selected", "true");
      await expect(tab(scope, "Overview")).toHaveAttribute("aria-selected", "false");
      await expect(visiblePanels(scope)).toHaveText(["Preferences."]);

      await tab(scope, "Billing").click({ force: true });
      await expect(tab(scope, "Settings")).toHaveAttribute("aria-selected", "true");
    });

    test("keyboard follows the APG automatic-activation model", async ({ page }) => {
      const scope = example(page, framework, "tabs-basic");
      await tab(scope, "Overview").focus();

      // ArrowRight skips the disabled Billing tab.
      await page.keyboard.press("ArrowRight");
      await expect(tab(scope, "Settings")).toBeFocused();
      await expect(tab(scope, "Settings")).toHaveAttribute("aria-selected", "true");
      await expect(tab(scope, "Settings")).toHaveAttribute("tabindex", "0");
      await expect(tab(scope, "Overview")).toHaveAttribute("tabindex", "-1");

      await page.keyboard.press("End");
      await expect(tab(scope, "Security")).toBeFocused();
      await page.keyboard.press("ArrowRight");
      await expect(tab(scope, "Overview")).toBeFocused();
      await page.keyboard.press("ArrowLeft");
      await expect(tab(scope, "Security")).toBeFocused();
      await page.keyboard.press("Home");
      await expect(tab(scope, "Overview")).toBeFocused();
      await expect(visiblePanels(scope)).toHaveText(["Account summary."]);

      // Tab leaves the tablist for the active panel.
      await page.keyboard.press("Tab");
      await expect(scope.getByRole("tabpanel", { name: "Overview" })).toBeFocused();
    });

    test("focus ring is visible on the focused tab", async ({ page }) => {
      const scope = example(page, framework, "tabs-basic");
      await tab(scope, "Overview").focus();
      await page.keyboard.press("ArrowRight");
      const outline = await tab(scope, "Settings").evaluate((element) => getComputedStyle(element).outlineStyle);
      expect(outline).toBe("solid");
    });

    test("value model reports changes", async ({ page }) => {
      const scope = example(page, framework, "tabs-controlled");
      const output = section(page, framework).getByTestId("tabs-controlled-value");
      await expect(output).toHaveText("settings");
      await tab(scope, "Security").click();
      await expect(output).toHaveText("security");
      await tab(scope, "Security").focus();
      await page.keyboard.press("Home");
      await expect(output).toHaveText("overview");
    });

    test("panel slot renders rich content", async ({ page }) => {
      const scope = example(page, framework, "tabs-slot");
      await expect(scope.getByRole("tabpanel").locator("strong")).toHaveText("Rich Overview");
      await tab(scope, "Security").click();
      await expect(scope.getByRole("tabpanel").locator("strong")).toHaveText("Rich Security");
    });
  });
}

test("a consumer display rule doesn't reveal inactive panels", async ({ page }) => {
  // The Astro basic example has class="consumer-display", whose rule sets `.panel { display: block }`.
  const scope = example(page, "astro", "tabs-basic");
  await expect(scope).toHaveClass(/consumer-display/);
  await expect(visiblePanels(scope)).toHaveCount(1);
});

test("compiled Astro output without <asu-tabs> stays static: every panel visible", async ({ page }) => {
  const scope = example(page, "astro-static", "tabs-basic");
  await expect(scope).not.toHaveAttribute("data-enhanced");
  await expect(visiblePanels(scope)).toHaveCount(4);
  await tab(scope, "Settings").click();
  await expect(tab(scope, "Overview")).toHaveAttribute("aria-selected", "true");
});

test.describe("<asu-tabs> element", () => {
  test("moving the element reconnects without doubling listeners", async ({ page }) => {
    const host = section(page, "astro").locator("asu-tabs").filter({ has: page.getByTestId("tabs-basic") });
    const events = await host.evaluate(async (element) => {
      const parent = element.parentElement!;
      parent.append(element); // disconnect + connect
      let count = 0;
      element.addEventListener("asu-tabs-change", () => count++);
      element.querySelector<HTMLButtonElement>('[data-value="security"]')!.click();
      return count;
    });
    expect(events).toBe(1);
    const scope = example(page, "astro", "tabs-basic");
    await expect(scope).toHaveAttribute("data-enhanced", "true");
    await expect(visiblePanels(scope)).toHaveText(["Passwords and sessions."]);
  });

  test("value property reads and writes the selection without an event", async ({ page }) => {
    const host = section(page, "astro").locator("asu-tabs").filter({ has: page.getByTestId("tabs-basic") });
    const result = await host.evaluate((element) => {
      const tabs = element as HTMLElementTagNameMap["asu-tabs"];
      let count = 0;
      tabs.addEventListener("asu-tabs-change", () => count++);
      const before = tabs.value;
      tabs.value = "billing"; // disabled: falls back to the first enabled tab
      const fallback = tabs.value;
      tabs.value = "settings";
      return { before, fallback, after: tabs.value, count };
    });
    expect(result).toEqual({ before: "overview", fallback: "overview", after: "settings", count: 0 });
    await expect(visiblePanels(example(page, "astro", "tabs-basic"))).toHaveText(["Preferences."]);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("Astro output is readable: tabs render and every panel is visible", async ({ page }) => {
    await page.goto("/tabs/");
    const scope = example(page, "astro", "tabs-basic");
    await expect(scope).not.toHaveAttribute("data-enhanced");
    await expect(visiblePanels(scope)).toHaveCount(4);
    await expect(tab(scope, "Overview")).toHaveAttribute("aria-selected", "true");
  });
});
