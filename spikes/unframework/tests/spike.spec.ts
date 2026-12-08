import { expect, test, type Locator, type Page } from "@playwright/test";

// Every section renders the same examples from one `.uf.tsx` source:
// Astro (compiled, server-only), React (island) and two separate Vue islands.
const frameworks = ["astro", "react", "vue", "vue-2"] as const;
const interactive = ["react", "vue"] as const;

const section = (page: Page, framework: string): Locator =>
  page.locator(`section[data-framework="${framework}"]`);

const checkbox = (scope: Locator, name: string) =>
  scope.getByRole("checkbox", { name, exact: true });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  // Islands hydrate on load; wait until none is still server-rendered only.
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
});

test("renders every target without browser errors or duplicate ids", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") errors.push(message.text());
  });
  await page.reload();
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  expect(errors).toEqual([]);

  const ids = await page.locator("[id]").evaluateAll((elements) => elements.map((element) => element.id));
  expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
});

test("every target produces the same accessibility tree", async ({ page }) => {
  const reference = await section(page, "astro").getByTestId("form").ariaSnapshot();
  expect(reference).toContain('switch "Dark mode"');
  // Strict equality: toMatchAriaSnapshot only checks that the reference is a subset.
  for (const framework of frameworks) {
    expect(await section(page, framework).getByTestId("form").ariaSnapshot(), framework).toBe(reference);
  }
});

for (const framework of frameworks) {
  test.describe(framework, () => {
    test("Stack keeps list semantics and spacing tokens", async ({ page }) => {
      const list = section(page, framework).getByTestId("stack-list");
      await expect(list).toHaveJSProperty("tagName", "UL");
      await expect(list).toHaveAttribute("role", "list");
      await expect(list).toHaveCSS("list-style-type", "none");
      await expect(list).toHaveCSS("flex-direction", "column");
      await expect(list).toHaveCSS("gap", "8px"); // gap={2} -> --asu-space-2 (0.5rem)
      await expect(list.getByRole("listitem")).toHaveCount(3);
    });

    test("unlayered consumer CSS overrides the layered base styles", async ({ page }) => {
      await expect(section(page, framework).getByTestId("stack-override")).toHaveCSS("gap", "3px");
    });

    test("Checkbox wires label, description, error and states", async ({ page }) => {
      const scope = section(page, framework);
      await expect(checkbox(scope, "Accept terms")).toBeVisible();
      await expect(checkbox(scope, "Accept terms")).toHaveAttribute("required", "");

      const described = checkbox(scope, "Email updates");
      await expect(described).toHaveAccessibleDescription("At most one email a week. Choose this to continue.");
      await expect(described).toHaveAttribute("aria-invalid", "true");

      await expect(scope.getByRole("switch", { name: "Dark mode" })).toBeVisible();
      await expect(checkbox(scope, "Locked option")).toBeDisabled();
      await expect(checkbox(scope, "Starts checked")).toBeChecked();
    });

    test("Checkbox toggles from its label and the keyboard, with a visible focus ring", async ({ page }) => {
      const scope = section(page, framework);
      const input = checkbox(scope, "Accept terms");
      await scope.getByText("Accept terms", { exact: true }).click();
      await expect(input).toBeChecked();
      await input.focus();
      await page.keyboard.press("Space");
      await expect(input).not.toBeChecked();
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Tab");
      await expect(input).toBeFocused();
      await expect(input).not.toHaveCSS("outline-style", "none");
    });

    test("Checkbox takes part in native form submission", async ({ page }) => {
      const scope = section(page, framework);
      await scope.getByText("Accept terms", { exact: true }).click();
      const entries = await scope
        .getByTestId("form")
        .evaluate((form: HTMLFormElement) => [...new FormData(form)].map(([key, value]) => `${key}=${value}`));
      expect(entries).toContain("terms=yes");
      expect(entries).toContain("initial=on");
    });

    // KNOWN GAP: Unframework has no `useAttrs`, so attributes a component doesn't declare can only
    // fall through to its root element. A consumer's aria-describedby lands on the wrapper <div>.
    test("KNOWN GAP: undeclared attributes reach the wrapper, not the input", async ({ page }) => {
      const root = section(page, framework).getByTestId("cb-passthrough");
      await expect(root).toHaveJSProperty("tagName", "DIV");
      await expect(root).toHaveAttribute("aria-describedby", "consumer-hint");
      await expect(root.locator("input")).not.toHaveAttribute("aria-describedby", /.+/);
    });
  });
}

for (const framework of interactive) {
  test.describe(`${framework} island`, () => {
    test("emits change events and syncs the checked model", async ({ page }) => {
      const scope = section(page, framework);
      await scope.getByText("Accept terms", { exact: true }).click();
      await expect(scope.getByTestId("changes")).toHaveText("1");

      await checkbox(scope, "Starts checked").click();
      await expect(scope.getByTestId("controlled")).toHaveText("false");
      await expect(checkbox(scope, "Starts checked")).not.toBeChecked();
    });

    // KNOWN GAP: a bound `checked` model is framework state. A native form reset restores the
    // input's default without telling the framework, so the DOM and the state disagree.
    test("KNOWN GAP: native form reset desyncs a bound checked model", async ({ page }) => {
      const scope = section(page, framework);
      await checkbox(scope, "Starts checked").click();
      await expect(scope.getByTestId("controlled")).toHaveText("false");
      await scope.getByRole("button", { name: "Reset" }).click();
      await expect(checkbox(scope, "Starts checked")).toBeChecked();
      await expect(scope.getByTestId("controlled")).toHaveText("false");
    });
  });
}

// KNOWN GAP: the `checked` model has no uncontrolled initial value. Astro and Vue render a
// checked box the user can still toggle; React treats any `checked` prop as controlled, and
// with no onCheckedChange handler the box is stuck. There is no `defaultChecked` to use instead.
test("KNOWN GAP: `checked` without a handler toggles in Astro and Vue but is locked in React", async ({ page }) => {
  for (const framework of ["astro", "vue", "react"] as const) {
    const input = checkbox(section(page, framework), "Uncontrolled start");
    await expect(input, framework).toBeChecked();
    await input.click();
    if (framework === "react") await expect(input, framework).toBeChecked();
    else await expect(input, framework).not.toBeChecked();
  }
});

test("Astro output works without JavaScript: native toggle and reset", async ({ page }) => {
  const scope = section(page, "astro");
  await expect(scope.locator("script")).toHaveCount(0);
  await scope.getByText("Uncontrolled start", { exact: true }).click();
  await expect(checkbox(scope, "Uncontrolled start")).not.toBeChecked();
  await scope.getByRole("button", { name: "Reset" }).click();
  await expect(checkbox(scope, "Uncontrolled start")).toBeChecked();
});
