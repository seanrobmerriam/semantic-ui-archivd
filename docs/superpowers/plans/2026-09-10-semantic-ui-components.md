# Semantic UI Components Implementation Plan

> Implementation delivered 2026-09-11. See [verification and adaptations](../../components/implementation-status.md) and the [component reference](../../components/README.md). The original procedure below is retained as the implementation specification.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Delegate only if the user authorizes it.

**Goal:** Deliver matching Astro and React implementations for all 30 components in `components.md`.

**Architecture:** Every component owns its Astro renderer, React renderer, shared typed class-generation function, and primitive-only stylesheet. Shared foundation styles and utilities remain global. Interactive components use native controls and small Astro scripts or React state, with no legacy Semantic runtime.

**Tech Stack:** Astro, TypeScript, React integration, semantic-ui-css, clsx, tailwind-merge; Playwright for browser behavior verification.

**Spec:** `components.md`, `AGENTS.md`, and `.agents/skills/creating-sematic-ui-components/SKILL.md` (directory spelling is intentional).

## Global Constraints

- “Do not use Semantic UI JavaScript.”
- “Do not use jQuery.”
- “Do not alter public APIs of existing components without a clear requirement.”
- “Do not depend on Tailwind for core component styling.”
- “Use `cn()` for all nontrivial class composition.”
- “All project-specific component classes must be namespaced with: `asu-`”.
- “Use shared `--asu-*` variables for project-specific styling.”
- Both renderers import `../../styles/semantic.css` and their own stylesheet; never import `semantic-ui-css/semantic.css` or this package from itself.
- Retain native attribute/event typing; omit conflicting native keys when composing custom props. Structural Astro slots correspond to ReactNode props. Do not pass custom variant props to the DOM.
- Preserve caller overrides for external-link target/rel; use `isExternalUrl` for defaults. Disabled anchors lose href and use aria-disabled/tabindex; actual buttons use disabled.
- Existing Node floor is `>=22.12.0`. Select dependencies compatible with installed Astro using package peer metadata; do not assume newest versions are compatible.

## Current repository evidence

Checked on 2026-09-10. `components.md` contains **30**, not 31, component rows. Button, Card, and Navbar already have their four core files and need audit/completion. The other 27 are new.

`src/styles/semantic.css` **exists** and correctly imports variables, reset, site, and utilities. Reset/site import their individual Semantic foundations. Preserve this file; there is no missing-foundation-file task.

Remaining baseline issues: package.json lacks React/integration/types, clsx and tailwind-merge; tsconfig lacks the `@/*` alias; `src/lib/utils.ts` contains a stray standalone `@example`; both Button renderers import `../lib/utils` from the wrong directory; `Navbar.example.astro` imports `../components/Navbar/Navbar.astro` from the wrong directory. React JSX configuration/integration is absent. `pnpm-lock.yaml` exists but `pnpm` is unavailable in the inspected shell. Source and instructions already have user changes; preserve them and stage only task-owned changes if commits are requested.

## File responsibilities and verification workflow

For each component, the four explicitly listed core files are mandatory. Variants files export `<Component>VariantOptions` and `<lowercaseName>Variants(options = {}): string`, plus the named unions/types needed by both renderers. Component styles import the listed primitive(s) and add only necessary token overrides, focus styles, and reduced-motion rules. New components default to `variant="default"` where a variant exists, `size="md"` where a size exists, and false boolean flags. Existing defaults remain unchanged.

Create `src/pages/component-checks/<lowercaseName>.astro` per task as a review fixture with both framework versions. Use imports from `../../components/<Component>/<Component>.astro` and `.tsx`; give React an alias, and use `client:load` only for behavior that requires it. Include a labelled Astro section and a labelled React section, representative variants, native `id`/`data-*` attributes, and the task's edge cases. This small fixture set provides runnable examples without changing the landing page.

Create `tests/components/<lowercaseName>.spec.ts` only for meaningful behavior/regression tests, using Playwright against the matching fixture URL. Static styling checks may remain documented browser checks in `src/components/<Component>/README.md`; do not create tests merely asserting source text. Each component directory must also contain `README.md`, alongside the four core files. Each README records API/defaults, slots/React props, keyboard behavior, and at least one complete Astro example in an `astro` code block and one equivalent React example in a `tsx` code block. Include imports, required props, and any necessary state or hydration setup so both examples are usable.

For new sizes, use explicit `sm → small`, `md → ''`, `lg → large` only where the primitive supports those classes. Define component-prefixed color unions with the Semantic palette red/orange/yellow/olive/green/teal/blue/violet/purple/pink/brown/grey/black only for components that expose color. Avoid a new shared abstraction until repetition warrants it.

## Task 0: Make the existing Button example build and establish verification

**Modify:** `package.json`, `pnpm-lock.yaml`, `astro.config.mjs`, `tsconfig.json`, `src/lib/utils.ts`, `src/components/Button/Button.astro`, `src/components/Button/Button.tsx`, `src/components/Navbar/Navbar.example.astro`.
**Create:** `playwright.config.ts`, `src/pages/component-checks/button.astro`, `tests/components/button.spec.ts`.
**Consumes:** existing `cn(...inputs: ClassValue[]): string` and `isExternalUrl(url: string): boolean`.
**Produces:** a working Astro/React fixture and `check`/`test:components` package scripts.

- [ ] Record baseline `npm run build` errors before changing code. Inspect installed Astro documentation and peer metadata for integration/JSX setup; consult the Astro guides linked by AGENTS.md before adding routes/renderers. Enable the repository's pnpm version through the available package-manager tooling, preserving its lockfile; do not introduce an npm lockfile.
- [ ] Add compatible `@astrojs/react`, `react`, `react-dom`, `clsx`, and `tailwind-merge`; add `@types/react`, `@types/react-dom`, `@astrojs/check`, and `@playwright/test` as development dependencies. Update the existing lockfile with pnpm.
- [ ] Configure React and path resolution using these entries (merge with existing configuration):

```ts
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
export default defineConfig({ integrations: [react()] });
```

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] },
    "jsx": "react-jsx",
    "jsxImportSource": "react"
  }
}
```

- [ ] Delete only the invalid standalone `@example` token in utils.ts. Replace both Button utility imports with `@/lib/utils`. Change the Navbar example import to `./Navbar.astro`.
- [ ] Add scripts `"check": "astro check"` and `"test:components": "playwright test"`. Configure Playwright:

```ts
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/components',
  use: { baseURL: 'http://localhost:4321' },
});
```

- [ ] Create the fixture with identical disabled links in both frameworks:

```astro
---
import Button from '../../components/Button/Button.astro';
import ReactButton from '../../components/Button/Button.tsx';
---
<section aria-label="Astro"><Button href="/blocked" disabled>Blocked</Button></section>
<section aria-label="React"><ReactButton href="/blocked" disabled>Blocked</ReactButton></section>
```

```ts
import { test, expect } from '@playwright/test';
test('disabled links cannot navigate in either renderer', async ({ page }) => {
  await page.goto('/component-checks/button');
  for (const framework of ['Astro', 'React']) {
    const link = page.getByRole('region', { name: framework }).locator('a');
    await expect(link).not.toHaveAttribute('href');
    await expect(link).toHaveAttribute('aria-disabled', 'true');
    await expect(link).toHaveAttribute('tabindex', '-1');
  }
});
```

- [ ] Run `npm run check` and `npm run build`; fix baseline compiler errors in the three existing components without redesigning their APIs. Start fixtures using `npm run dev -- --background --host 127.0.0.1 --port 4321` per AGENTS.md; use `npm run astro -- dev status`/`logs` to inspect it. If this installed CLI rejects background mode, record that incompatibility and run the same dev command in a managed background terminal session without that flag.
- [ ] Run `npm run test:components -- tests/components/button.spec.ts`. Expected: passing disabled-link assertions for both renderers. Install the Playwright browser through the package tooling if absent. Do not report typecheck/build completion from the default landing page alone: the new fixture must render both components.

## Component task sequence

Execute in the order below so shared implementations precede aliases. Within each task, inspect `node_modules/semantic-ui-css/components/<primitive>.css` selectors before implementing DOM. The API contracts below are the proposed bounded first release; they do not imply every legacy Semantic option or JavaScript module feature.

### Task 1: Button — audit and complete

**Files:**
- Modify: `src/components/Button/Button.astro`
- Modify: `src/components/Button/Button.tsx`
- Modify: `src/components/Button/button.variants.ts`
- Modify: `src/components/Button/button.css`
- Extend: `src/pages/component-checks/button.astro`
- Create: `src/components/Button/README.md`
- Behavioral regression location, when applicable: `tests/components/button.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `buttonVariants(options: ButtonVariantOptions = {}): string` and matching default-export `Button` framework components. Preserve ButtonVariant primary/secondary/outline/ghost/link/destructive, size sm/md/lg, fullWidth, icon, loading, disabled, href, target, rel. Preserve primary default.

**DOM and behavior:** Keep native button default type=button and anchor when href exists. Use a discriminated native attribute union so anchors accept download/hreflang and buttons accept form/type. Loading disables activation and sets aria-busy; caller events cannot activate disabled controls.

- [ ] Inspect the installed button CSS selectors and compare them to the specified DOM. Document only supported class options in `button.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check form submission only for type=submit, external target/rel defaults and overrides, disabled/loading navigation suppression, and custom tabindex on enabled controls.

```astro
<Button variant="primary" loading>Saving</Button>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/button.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `buttonVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/button.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/button` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check form submission only for type=submit, external target/rel defaults and overrides, disabled/loading navigation suppression, and custom tabindex on enabled controls.
- [ ] Complete `src/components/Button/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Button component` (or `fix: complete Button component` for existing files).

### Task 2: Card — audit and complete

**Files:**
- Modify: `src/components/Card/Card.astro`
- Modify: `src/components/Card/Card.tsx`
- Modify: `src/components/Card/card.variants.ts`
- Modify: `src/components/Card/card.css`
- Create: `src/pages/component-checks/card.astro`
- Create: `src/components/Card/README.md`
- Behavioral regression location, when applicable: `tests/components/card.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `cardVariants(options: CardVariantOptions = {}): string` and matching default-export `Card` framework components. Preserve variant default/raised/outline/flat, as div/article, color, fluid, centered, href, target, rel.

**DOM and behavior:** Preserve image, content > header/meta/description, and extra content regions. Default content maps to description; React uses image/header/meta/children/extra. Linked root is an anchor; document that linked cards cannot contain nested interactive children.

- [ ] Inspect the installed card CSS selectors and compare them to the specified DOM. Document only supported class options in `card.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check absent slots omit empty wrappers, all regions appear in the correct hierarchy, native anchor attributes survive, and external defaults respect overrides.

```astro
<Card variant="raised" fluid>Account overview</Card>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/card.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `cardVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/card.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/card` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check absent slots omit empty wrappers, all regions appear in the correct hierarchy, native anchor attributes survive, and external defaults respect overrides.
- [ ] Complete `src/components/Card/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Card component` (or `fix: complete Card component` for existing files).

### Task 3: Navbar — audit and complete

**Files:**
- Modify: `src/components/Navbar/Navbar.astro`
- Modify: `src/components/Navbar/Navbar.tsx`
- Modify: `src/components/Navbar/navbar.variants.ts`
- Modify: `src/components/Navbar/navbar.css`
- Create: `src/pages/component-checks/navbar.astro`
- Create: `src/components/Navbar/README.md`
- Behavioral regression location, when applicable: `tests/components/navbar.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `navbarVariants(options: NavbarVariantOptions = {}): string` and matching default-export `Navbar` framework components. Preserve variant default/secondary/pointing/tabular/text, size, position static/top/bottom, color, inverted, borderless, compact, fluid, stackable.

**DOM and behavior:** Use nav with Primary navigation default label and override support. Retain brand/start/default/end slots and equivalent props; end renders right menu. Audit start wrapper against menu direct-child selectors. No unsolicited mobile toggle or tab behavior.

- [ ] Inspect the installed menu CSS selectors and compare them to the specified DOM. Document only supported class options in `navbar.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check labelled navigation, real links and aria-current, fixed top/bottom classes, responsive stacking at 375px, no overflow, and source-compatible existing examples.

```astro
<Navbar variant="secondary" stackable><a class="item" href="/">Home</a></Navbar>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/navbar.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `navbarVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/menu.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/navbar` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check labelled navigation, real links and aria-current, fixed top/bottom classes, responsive stacking at 375px, no overflow, and source-compatible existing examples.
- [ ] Complete `src/components/Navbar/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Navbar component` (or `fix: complete Navbar component` for existing files).

### Task 4: Container

**Files:**
- Create: `src/components/Container/Container.astro`
- Create: `src/components/Container/Container.tsx`
- Create: `src/components/Container/container.variants.ts`
- Create: `src/components/Container/container.css`
- Create: `src/pages/component-checks/container.astro`
- Create: `src/components/Container/README.md`
- Behavioral regression location, when applicable: `tests/components/container.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `containerVariants(options: ContainerVariantOptions = {}): string` and matching default-export `Container` framework components. fluid?: boolean; text?: boolean; textAlign?: left/center/right/justified.

**DOM and behavior:** Render div.ui.container with optional text/fluid and native aligned/justified classes; default slot/children only.

- [ ] Inspect the installed container CSS selectors and compare them to the specified DOM. Document only supported class options in `container.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check centered container widths on desktop, fluid sizing, text width, and class/native attribute passthrough.

```astro
<Container text>Readable content</Container>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/container.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `containerVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/container.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/container` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check centered container widths on desktop, fluid sizing, text width, and class/native attribute passthrough.
- [ ] Complete `src/components/Container/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Container component` (or `fix: complete Container component` for existing files).

### Task 5: Segment

**Files:**
- Create: `src/components/Segment/Segment.astro`
- Create: `src/components/Segment/Segment.tsx`
- Create: `src/components/Segment/segment.variants.ts`
- Create: `src/components/Segment/segment.css`
- Create: `src/pages/component-checks/segment.astro`
- Create: `src/components/Segment/README.md`
- Behavioral regression location, when applicable: `tests/components/segment.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `segmentVariants(options: SegmentVariantOptions = {}): string` and matching default-export `Segment` framework components. variant?: default/raised/stacked/piled; basic, padded, compact, inverted, loading?: boolean; color?: SegmentColor.

**DOM and behavior:** Render section.ui.segment; native attributes permit labelled sections. Render default content only; loading adds aria-busy.

- [ ] Inspect the installed segment CSS selectors and compare them to the specified DOM. Document only supported class options in `segment.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check every variant against installed CSS, loading busy semantics, content preservation, and reduced-motion treatment for loading.

```astro
<Segment variant="raised">Summary</Segment>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/segment.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `segmentVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/segment.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/segment` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check every variant against installed CSS, loading busy semantics, content preservation, and reduced-motion treatment for loading.
- [ ] Complete `src/components/Segment/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Segment component` (or `fix: complete Segment component` for existing files).

### Task 6: Divider

**Files:**
- Create: `src/components/Divider/Divider.astro`
- Create: `src/components/Divider/Divider.tsx`
- Create: `src/components/Divider/divider.variants.ts`
- Create: `src/components/Divider/divider.css`
- Create: `src/pages/component-checks/divider.astro`
- Create: `src/components/Divider/README.md`
- Behavioral regression location, when applicable: `tests/components/divider.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `dividerVariants(options: DividerVariantOptions = {}): string` and matching default-export `Divider` framework components. horizontal, hidden, fitted, inverted, section?: boolean.

**DOM and behavior:** Use hr.ui.divider for empty separators; use div.ui.horizontal.divider with role=separator for supplied content. Hidden decorative spacing is aria-hidden.

- [ ] Inspect the installed divider CSS selectors and compare them to the specified DOM. Document only supported class options in `divider.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check empty divider semantics, horizontal labelled content, hidden decorative state, and React/Astro element parity.

```astro
<Divider horizontal>Or</Divider>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/divider.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `dividerVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/divider.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/divider` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check empty divider semantics, horizontal labelled content, hidden decorative state, and React/Astro element parity.
- [ ] Complete `src/components/Divider/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Divider component` (or `fix: complete Divider component` for existing files).

### Task 7: Header

**Files:**
- Create: `src/components/Header/Header.astro`
- Create: `src/components/Header/Header.tsx`
- Create: `src/components/Header/header.variants.ts`
- Create: `src/components/Header/header.css`
- Create: `src/pages/component-checks/header.astro`
- Create: `src/components/Header/README.md`
- Behavioral regression location, when applicable: `tests/components/header.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `headerVariants(options: HeaderVariantOptions = {}): string` and matching default-export `Header` framework components. level?: 1/2/3/4/5/6 (default 2); size?: sm/md/lg; dividing, block, inverted?: boolean; color?: HeaderColor.

**DOM and behavior:** Render selected native heading.ui.header. Optional subheader slot/prop renders div.sub.header within heading; keep content phrasing-compatible.

- [ ] Inspect the installed header CSS selectors and compare them to the specified DOM. Document only supported class options in `header.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check actual heading levels, subheader structure, default h2, and consumer accessible-name/native attributes.

```astro
<Header level={2} dividing>Account</Header>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/header.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `headerVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/header.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/header` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check actual heading levels, subheader structure, default h2, and consumer accessible-name/native attributes.
- [ ] Complete `src/components/Header/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Header component` (or `fix: complete Header component` for existing files).

### Task 8: Icon

**Files:**
- Create: `src/components/Icon/Icon.astro`
- Create: `src/components/Icon/Icon.tsx`
- Create: `src/components/Icon/icon.variants.ts`
- Create: `src/components/Icon/icon.css`
- Create: `src/pages/component-checks/icon.astro`
- Create: `src/components/Icon/README.md`
- Behavioral regression location, when applicable: `tests/components/icon.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `iconVariants(options: IconVariantOptions = {}): string` and matching default-export `Icon` framework components. name: string; decorative?: boolean (default true); label?: string; size?: sm/md/lg; loading, disabled?: boolean.

**DOM and behavior:** Render i with icon font classes using iconVariants; no ui prefix. Decorative icons use aria-hidden; meaningful icons require label and role=img. Import icon.css font assets through the bundler.

- [ ] Inspect the installed icon CSS selectors and compare them to the specified DOM. Document only supported class options in `icon.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check emitted font assets load without 404, labelled/decorative accessibility, and reduced motion disables loading rotation.

```astro
<Icon name="search" decorative={false} label="Search" />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/icon.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `iconVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/icon.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/icon` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check emitted font assets load without 404, labelled/decorative accessibility, and reduced motion disables loading rotation.
- [ ] Complete `src/components/Icon/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Icon component` (or `fix: complete Icon component` for existing files).

### Task 9: Label

**Files:**
- Create: `src/components/Label/Label.astro`
- Create: `src/components/Label/Label.tsx`
- Create: `src/components/Label/label.variants.ts`
- Create: `src/components/Label/label.css`
- Create: `src/pages/component-checks/label.astro`
- Create: `src/components/Label/README.md`
- Behavioral regression location, when applicable: `tests/components/label.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `labelVariants(options: LabelVariantOptions = {}): string` and matching default-export `Label` framework components. variant?: default/basic; color?: LabelColor; size?: sm/md/lg; circular, pointing?: boolean; href?: string; target?: string; rel?: string.

**DOM and behavior:** Use span.ui.label or anchor; default content and detail region span.detail. Keep Label a badge-like Semantic label, never an HTML form label.

- [ ] Inspect the installed label CSS selectors and compare them to the specified DOM. Document only supported class options in `label.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check anchor semantics, detail region, native size/color classes, and external-link defaults/overrides.

```astro
<Label color="teal">New</Label>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/label.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `labelVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/label.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/label` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check anchor semantics, detail region, native size/color classes, and external-link defaults/overrides.
- [ ] Complete `src/components/Label/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Label component` (or `fix: complete Label component` for existing files).

### Task 10: Badge

**Files:**
- Create: `src/components/Badge/Badge.astro`
- Create: `src/components/Badge/Badge.tsx`
- Create: `src/components/Badge/badge.variants.ts`
- Create: `src/components/Badge/badge.css`
- Create: `src/pages/component-checks/badge.astro`
- Create: `src/components/Badge/README.md`
- Behavioral regression location, when applicable: `tests/components/badge.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `badgeVariants(options: BadgeVariantOptions = {}): string` and matching default-export `Badge` framework components. variant?: default/basic; color?: BadgeColor; size?: sm/md/lg; circular?: boolean.

**DOM and behavior:** Use span.ui.label for compact status/count, default slot/children. Reuse Label styling and shared mapping through an explicit badgeVariants adapter; retain four Badge files and no link API.

- [ ] Inspect the installed label CSS selectors and compare them to the specified DOM. Document only supported class options in `badge.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check zero counts remain visible, circular count styling, and no automatic live announcements or misleading form-label semantics.

```astro
<Badge circular>0</Badge>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/badge.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `badgeVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/label.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/badge` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check zero counts remain visible, circular count styling, and no automatic live announcements or misleading form-label semantics.
- [ ] Complete `src/components/Badge/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Badge component` (or `fix: complete Badge component` for existing files).

### Task 11: Message

**Files:**
- Create: `src/components/Message/Message.astro`
- Create: `src/components/Message/Message.tsx`
- Create: `src/components/Message/message.variants.ts`
- Create: `src/components/Message/message.css`
- Create: `src/pages/component-checks/message.astro`
- Create: `src/components/Message/README.md`
- Behavioral regression location, when applicable: `tests/components/message.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `messageVariants(options: MessageVariantOptions = {}): string` and matching default-export `Message` framework components. variant?: default/info/success/warning/error; compact, floating, attached?: boolean.

**DOM and behavior:** Use div.ui.message with optional header slot/prop > div.header and default content. No automatic alert role for static text. Caller may provide role/live attributes.

- [ ] Inspect the installed message CSS selectors and compare them to the specified DOM. Document only supported class options in `message.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check all status class mappings, empty-header omission, native live-region overrides, and readable content at narrow widths.

```astro
<Message variant="info">Your changes are saved locally.</Message>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/message.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `messageVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/message.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/message` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check all status class mappings, empty-header omission, native live-region overrides, and readable content at narrow widths.
- [ ] Complete `src/components/Message/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Message component` (or `fix: complete Message component` for existing files).

### Task 12: Alert

**Files:**
- Create: `src/components/Alert/Alert.astro`
- Create: `src/components/Alert/Alert.tsx`
- Create: `src/components/Alert/alert.variants.ts`
- Create: `src/components/Alert/alert.css`
- Create: `src/pages/component-checks/alert.astro`
- Create: `src/components/Alert/README.md`
- Behavioral regression location, when applicable: `tests/components/alert.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `alertVariants(options: AlertVariantOptions = {}): string` and matching default-export `Alert` framework components. variant?: info/success/warning/error (default info); title?: string.

**DOM and behavior:** Use Message markup and adapter mapping; four Alert files. Default role=alert for error/warning and role=status for info/success, with caller override. Title renders header. No dismissal state in first release.

- [ ] Inspect the installed message CSS selectors and compare them to the specified DOM. Document only supported class options in `alert.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check role defaults and overrides, title/content order, and matching server-rendered markup; do not claim initial static alerts always announce.

```astro
<Alert variant="error" title="Save failed">Try again.</Alert>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/alert.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `alertVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/message.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/alert` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check role defaults and overrides, title/content order, and matching server-rendered markup; do not claim initial static alerts always announce.
- [ ] Complete `src/components/Alert/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Alert component` (or `fix: complete Alert component` for existing files).

### Task 13: Loader

**Files:**
- Create: `src/components/Loader/Loader.astro`
- Create: `src/components/Loader/Loader.tsx`
- Create: `src/components/Loader/loader.variants.ts`
- Create: `src/components/Loader/loader.css`
- Create: `src/pages/component-checks/loader.astro`
- Create: `src/components/Loader/README.md`
- Behavioral regression location, when applicable: `tests/components/loader.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `loaderVariants(options: LoaderVariantOptions = {}): string` and matching default-export `Loader` framework components. size?: sm/md/lg; active?: boolean (default true); inline?: boolean (default true); centered, inverted?: boolean; label?: string (default Loading).

**DOM and behavior:** Use div.ui.loader with active/inline/centered/text classes where appropriate; label is visible for text loader or visually hidden otherwise; active role=status, inactive hidden.

- [ ] Inspect the installed loader CSS selectors and compare them to the specified DOM. Document only supported class options in `loader.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check accessible label, inactive removal from accessibility tree, upstream animation, and static reduced-motion indicator.

```astro
<Loader label="Loading results" />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/loader.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `loaderVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/loader.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/loader` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check accessible label, inactive removal from accessibility tree, upstream animation, and static reduced-motion indicator.
- [ ] Complete `src/components/Loader/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Loader component` (or `fix: complete Loader component` for existing files).

### Task 14: List

**Files:**
- Create: `src/components/List/List.astro`
- Create: `src/components/List/List.tsx`
- Create: `src/components/List/list.variants.ts`
- Create: `src/components/List/list.css`
- Create: `src/pages/component-checks/list.astro`
- Create: `src/components/List/README.md`
- Behavioral regression location, when applicable: `tests/components/list.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `listVariants(options: ListVariantOptions = {}): string` and matching default-export `List` framework components. ordered, bulleted, divided, relaxed, horizontal?: boolean.

**DOM and behavior:** Render ol when ordered otherwise ul, both ui.list; accept native li.item children. Docs demonstrate nested content/header/description markup without extra wrappers.

- [ ] Inspect the installed list CSS selectors and compare them to the specified DOM. Document only supported class options in `list.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check list/listitem semantics, nested lists, ordered numbering, and divided/horizontal styling.

```astro
<List ordered><li class="item">First step</li></List>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/list.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `listVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/list.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/list` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check list/listitem semantics, nested lists, ordered numbering, and divided/horizontal styling.
- [ ] Complete `src/components/List/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add List component` (or `fix: complete List component` for existing files).

### Task 15: Statistic

**Files:**
- Create: `src/components/Statistic/Statistic.astro`
- Create: `src/components/Statistic/Statistic.tsx`
- Create: `src/components/Statistic/statistic.variants.ts`
- Create: `src/components/Statistic/statistic.css`
- Create: `src/pages/component-checks/statistic.astro`
- Create: `src/components/Statistic/README.md`
- Behavioral regression location, when applicable: `tests/components/statistic.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `statisticVariants(options: StatisticVariantOptions = {}): string` and matching default-export `Statistic` framework components. size?: sm/md/lg; color?: StatisticColor; horizontal, inverted?: boolean; value: string | number; label: string.

**DOM and behavior:** Render div.ui.statistic > div.value + div.label. Keep zero visible; native attributes label the group where needed.

- [ ] Inspect the installed statistic CSS selectors and compare them to the specified DOM. Document only supported class options in `statistic.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check 0, large numbers, long labels, horizontal layout, and no accidental live-region announcements.

```astro
<Statistic value={0} label="Open issues" />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/statistic.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `statisticVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/statistic.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/statistic` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check 0, large numbers, long labels, horizontal layout, and no accidental live-region announcements.
- [ ] Complete `src/components/Statistic/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Statistic component` (or `fix: complete Statistic component` for existing files).

### Task 16: Grid

**Files:**
- Create: `src/components/Grid/Grid.astro`
- Create: `src/components/Grid/Grid.tsx`
- Create: `src/components/Grid/grid.variants.ts`
- Create: `src/components/Grid/grid.css`
- Create: `src/pages/component-checks/grid.astro`
- Create: `src/components/Grid/README.md`
- Behavioral regression location, when applicable: `tests/components/grid.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `gridVariants(options: GridVariantOptions = {}): string` and matching default-export `Grid` framework components. columns?: 1..16; stackable, doubling, divided, relaxed?: boolean; centered?: boolean.

**DOM and behavior:** Render div.ui.grid; map column counts explicitly one through sixteen plus column. Consumer children use div.column and optional div.row; docs show both frameworks. Do not add 16 separate subcomponents.

- [ ] Inspect the installed grid CSS selectors and compare them to the specified DOM. Document only supported class options in `grid.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check 1/3/16 column class mappings, direct-child columns, row grouping, and stackable layout at 375px.

```astro
<Grid columns={2} stackable><div class="column">Left</div><div class="column">Right</div></Grid>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/grid.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `gridVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/grid.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/grid` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check 1/3/16 column class mappings, direct-child columns, row grouping, and stackable layout at 375px.
- [ ] Complete `src/components/Grid/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Grid component` (or `fix: complete Grid component` for existing files).

### Task 17: Form

**Files:**
- Create: `src/components/Form/Form.astro`
- Create: `src/components/Form/Form.tsx`
- Create: `src/components/Form/form.variants.ts`
- Create: `src/components/Form/form.css`
- Create: `src/pages/component-checks/form.astro`
- Create: `src/components/Form/README.md`
- Behavioral regression location, when applicable: `tests/components/form.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `formVariants(options: FormVariantOptions = {}): string` and matching default-export `Form` framework components. state?: default/loading/success/warning/error; size?: sm/md/lg; inverted?: boolean.

**DOM and behavior:** Render native form.ui.form; preserve method/action/enctype and React onSubmit. Supply default content with field/fields wrappers in examples, and fieldset/legend for groups. Loading sets aria-busy without silently disabling all fields.

- [ ] Inspect the installed form CSS selectors and compare them to the specified DOM. Document only supported class options in `form.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check native submit/FormData, browser required validation, state classes, and no preventDefault unless supplied by caller.

```astro
<Form action="/submit" method="post"><button type="submit">Submit</button></Form>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/form.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `formVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/form.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/form` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check native submit/FormData, browser required validation, state classes, and no preventDefault unless supplied by caller.
- [ ] Complete `src/components/Form/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Form component` (or `fix: complete Form component` for existing files).

### Task 18: Input

**Files:**
- Create: `src/components/Input/Input.astro`
- Create: `src/components/Input/Input.tsx`
- Create: `src/components/Input/input.variants.ts`
- Create: `src/components/Input/input.css`
- Create: `src/pages/component-checks/input.astro`
- Create: `src/components/Input/README.md`
- Behavioral regression location, when applicable: `tests/components/input.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `inputVariants(options: InputVariantOptions = {}): string` and matching default-export `Input` framework components. size?: sm/md/lg; fluid, loading, error?: boolean; native input attributes including type/name/value/disabled.

**DOM and behavior:** Outer div.ui.input holds input and optional leading/trailing slot/ReactNode regions. Native input attributes/events/class go to input; wrapperClass controls wrapper additions. Accessible labels use external label for=id; loading sets input aria-busy and error sets aria-invalid unless overridden.

- [ ] Inspect the installed input CSS selectors and compare them to the specified DOM. Document only supported class options in `input.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check label association, value/FormData, disabled and required semantics, native size attribute collision avoidance, and error/loading attributes on control.

```astro
<Input id="email" name="email" type="email" required />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/input.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `inputVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/input.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/input` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check label association, value/FormData, disabled and required semantics, native size attribute collision avoidance, and error/loading attributes on control.
- [ ] Complete `src/components/Input/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Input component` (or `fix: complete Input component` for existing files).

### Task 19: Textarea

**Files:**
- Create: `src/components/Textarea/Textarea.astro`
- Create: `src/components/Textarea/Textarea.tsx`
- Create: `src/components/Textarea/textarea.variants.ts`
- Create: `src/components/Textarea/textarea.css`
- Create: `src/pages/component-checks/textarea.astro`
- Create: `src/components/Textarea/README.md`
- Behavioral regression location, when applicable: `tests/components/textarea.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `textareaVariants(options: TextareaVariantOptions = {}): string` and matching default-export `Textarea` framework components. rows?: number (default 3); error?: boolean; native textarea props; value?: string.

**DOM and behavior:** Render div.ui.form > div.field > textarea so form.css selectors apply standalone. Map variant error to field. Native attributes/class target textarea; wrapperClass targets root. Astro uses escaped text content for initial value; React supports value/defaultValue without children conflict.

- [ ] Inspect the installed form CSS selectors and compare them to the specified DOM. Document only supported class options in `textarea.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check multiline escaping, labels, FormData, default/controlled React editing and reset, disabled/required, and standalone CSS.

```astro
<Textarea id="notes" name="notes" rows={4} />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/textarea.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `textareaVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/form.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/textarea` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check multiline escaping, labels, FormData, default/controlled React editing and reset, disabled/required, and standalone CSS.
- [ ] Complete `src/components/Textarea/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Textarea component` (or `fix: complete Textarea component` for existing files).

### Task 20: Checkbox

**Files:**
- Create: `src/components/Checkbox/Checkbox.astro`
- Create: `src/components/Checkbox/Checkbox.tsx`
- Create: `src/components/Checkbox/checkbox.variants.ts`
- Create: `src/components/Checkbox/checkbox.css`
- Create: `src/pages/component-checks/checkbox.astro`
- Create: `src/components/Checkbox/README.md`
- Behavioral regression location, when applicable: `tests/components/checkbox.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `checkboxVariants(options: CheckboxVariantOptions = {}): string` and matching default-export `Checkbox` framework components. variant?: default/toggle/slider; checked/defaultChecked?: boolean; disabled?: boolean; label: string; id: string; native input props excluding type.

**DOM and behavior:** Render div.ui.checkbox > input[type=checkbox] + label[for]. Keep native input keyboard/focus/form behavior; visual state follows checked input selectors, not independent state. React forwards controlled checked/onChange and uncontrolled defaultChecked. Astro initial checked uses checked ?? defaultChecked.

- [ ] Inspect the installed checkbox CSS selectors and compare them to the specified DOM. Document only supported class options in `checkbox.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check Space toggles, clicking label, FormData checked/unchecked, disabled behavior, native form reset, and visible focus on styled control.

```astro
<Checkbox id="terms" name="terms" label="Accept terms" />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/checkbox.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `checkboxVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/checkbox.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/checkbox` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check Space toggles, clicking label, FormData checked/unchecked, disabled behavior, native form reset, and visible focus on styled control.
- [ ] Complete `src/components/Checkbox/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Checkbox component` (or `fix: complete Checkbox component` for existing files).

### Task 21: Radio

**Files:**
- Create: `src/components/Radio/Radio.astro`
- Create: `src/components/Radio/Radio.tsx`
- Create: `src/components/Radio/radio.variants.ts`
- Create: `src/components/Radio/radio.css`
- Create: `src/pages/component-checks/radio.astro`
- Create: `src/components/Radio/README.md`
- Behavioral regression location, when applicable: `tests/components/radio.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `radioVariants(options: RadioVariantOptions = {}): string` and matching default-export `Radio` framework components. checked/defaultChecked?: boolean; label: string; id: string; name: string; value: string; native input props excluding type.

**DOM and behavior:** Render div.ui.radio.checkbox > input[type=radio] + label[for]. Name groups native controls; group examples use fieldset and legend.

- [ ] Inspect the installed checkbox CSS selectors and compare them to the specified DOM. Document only supported class options in `radio.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check arrow keys select within group, only one submitted value, disabled exclusion, labels and form reset.

```astro
<Radio id="small" name="size" value="small" label="Small" />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/radio.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `radioVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/checkbox.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/radio` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check arrow keys select within group, only one submitted value, disabled exclusion, labels and form reset.
- [ ] Complete `src/components/Radio/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Radio component` (or `fix: complete Radio component` for existing files).

### Task 22: Select

**Files:**
- Create: `src/components/Select/Select.astro`
- Create: `src/components/Select/Select.tsx`
- Create: `src/components/Select/select.variants.ts`
- Create: `src/components/Select/select.css`
- Create: `src/pages/component-checks/select.astro`
- Create: `src/components/Select/README.md`
- Behavioral regression location, when applicable: `tests/components/select.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `selectVariants(options: SelectVariantOptions = {}): string` and matching default-export `Select` framework components. options: {value:string; label:string; disabled?:boolean}[]; placeholder?: string; native select props; multiple?: boolean.

**DOM and behavior:** Use native select inside div.ui.form > div.field, importing form.css only. Options are escaped text; placeholder is empty-value option, disabled when required. React supports value/defaultValue; Astro marks options selected using initial value. Do not build custom dropdown/search behavior.

- [ ] Inspect the installed form CSS selectors and compare them to the specified DOM. Document only supported class options in `select.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check keyboard selection, required placeholder, multiple FormData values, disabled options, controlled React updates and native reset.

```astro
<Select name="size" options={[{value:"sm",label:"Small"}]} />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/select.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `selectVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/form.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/select` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check keyboard selection, required placeholder, multiple FormData values, disabled options, controlled React updates and native reset.
- [ ] Complete `src/components/Select/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Select component` (or `fix: complete Select component` for existing files).

### Task 23: Table

**Files:**
- Create: `src/components/Table/Table.astro`
- Create: `src/components/Table/Table.tsx`
- Create: `src/components/Table/table.variants.ts`
- Create: `src/components/Table/table.css`
- Create: `src/pages/component-checks/table.astro`
- Create: `src/components/Table/README.md`
- Behavioral regression location, when applicable: `tests/components/table.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `tableVariants(options: TableVariantOptions = {}): string` and matching default-export `Table` framework components. celled, striped, compact, selectable, inverted, stackable?: boolean; color?: TableColor.

**DOM and behavior:** Render table.ui.table with caption/head/default/foot regions. Caption wraps caption; head wraps thead; default children supply tbody; foot wraps tfoot. Callers provide tr/th/td and scope. React props are caption/head/children/foot.

- [ ] Inspect the installed table CSS selectors and compare them to the specified DOM. Document only supported class options in `table.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check caption semantics, header associations, actual table DOM without div wrappers, empty body, and narrow-width behavior.

```astro
<Table celled><tbody><tr><td>Value</td></tr></tbody></Table>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/table.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `tableVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/table.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/table` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check caption semantics, header associations, actual table DOM without div wrappers, empty body, and narrow-width behavior.
- [ ] Complete `src/components/Table/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Table component` (or `fix: complete Table component` for existing files).

### Task 24: Breadcrumb

**Files:**
- Create: `src/components/Breadcrumb/Breadcrumb.astro`
- Create: `src/components/Breadcrumb/Breadcrumb.tsx`
- Create: `src/components/Breadcrumb/breadcrumb.variants.ts`
- Create: `src/components/Breadcrumb/breadcrumb.css`
- Create: `src/pages/component-checks/breadcrumb.astro`
- Create: `src/components/Breadcrumb/README.md`
- Behavioral regression location, when applicable: `tests/components/breadcrumb.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `breadcrumbVariants(options: BreadcrumbVariantOptions = {}): string` and matching default-export `Breadcrumb` framework components. items: {label:string; href?:string; current?:boolean}[]; label?: string (default Breadcrumb); divider?: string (default /).

**DOM and behavior:** Render nav.ui.breadcrumb with labelled navigation, sections as anchors/spans, aria-current=page for current item and aria-hidden divider spans between items. Require at most one current item; preserve supplied ordering.

- [ ] Inspect the installed breadcrumb CSS selectors and compare them to the specified DOM. Document only supported class options in `breadcrumb.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check zero/one/many items, no leading/trailing divider, real links, current-page semantics, and external-link defaults.

```astro
<Breadcrumb items={[{label:"Home",href:"/"},{label:"Docs",current:true}]} />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/breadcrumb.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `breadcrumbVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/breadcrumb.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/breadcrumb` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check zero/one/many items, no leading/trailing divider, real links, current-page semantics, and external-link defaults.
- [ ] Complete `src/components/Breadcrumb/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Breadcrumb component` (or `fix: complete Breadcrumb component` for existing files).

### Task 25: Pagination

**Files:**
- Create: `src/components/Pagination/Pagination.astro`
- Create: `src/components/Pagination/Pagination.tsx`
- Create: `src/components/Pagination/pagination.variants.ts`
- Create: `src/components/Pagination/pagination.css`
- Create: `src/pages/component-checks/pagination.astro`
- Create: `src/components/Pagination/README.md`
- Behavioral regression location, when applicable: `tests/components/pagination.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `paginationVariants(options: PaginationVariantOptions = {}): string` and matching default-export `Pagination` framework components. page: number; totalPages: number; hrefForPage: (page:number) => string; label?: string (default Pagination); siblingCount?: number (default 1).

**DOM and behavior:** Render nav.ui.pagination.menu with previous/next and page anchors. Shared paginationItems(page,totalPages,siblingCount) returns (number | "ellipsis-start" | "ellipsis-end")[]; clamp finite integer inputs to valid bounds, show first/last/current siblings, no items when totalPages<=0. Boundary controls omit href and use aria-disabled/tabindex=-1; current page uses aria-current=page.

- [ ] Inspect the installed menu CSS selectors and compare them to the specified DOM. Document only supported class options in `pagination.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check first/middle/last/empty/one-page cases, bounded output for 10000 pages, distinct ellipses, and actual navigation hrefs. Do not hydrate hrefForPage functions across Astro islands.

```astro
<Pagination page={2} totalPages={10} hrefForPage={(page) => `/items?page=${page}`} />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/pagination.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `paginationVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/menu.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/pagination` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check first/middle/last/empty/one-page cases, bounded output for 10000 pages, distinct ellipses, and actual navigation hrefs. Do not hydrate hrefForPage functions across Astro islands.
- [ ] Complete `src/components/Pagination/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Pagination component` (or `fix: complete Pagination component` for existing files).

### Task 26: Progress

**Files:**
- Create: `src/components/Progress/Progress.astro`
- Create: `src/components/Progress/Progress.tsx`
- Create: `src/components/Progress/progress.variants.ts`
- Create: `src/components/Progress/progress.css`
- Create: `src/pages/component-checks/progress.astro`
- Create: `src/components/Progress/README.md`
- Behavioral regression location, when applicable: `tests/components/progress.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `progressVariants(options: ProgressVariantOptions = {}): string` and matching default-export `Progress` framework components. value?: number; max?: number (default 100); label: string; color?: ProgressColor; size?: sm/md/lg; indicating?: boolean.

**DOM and behavior:** Render div.ui.progress[role=progressbar] with bar child, optional progress text, and label child. Shared normalizeProgress(value,max) returns {max:number,value:number|undefined,percent:number|undefined}; invalid max becomes 100; finite values clamp to 0..max; omitted/nonfinite value is indeterminate. Use scoped --asu-progress-percent inline custom property only for runtime width.

- [ ] Inspect the installed progress CSS selectors and compare them to the specified DOM. Document only supported class options in `progress.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check negative/over-max/zero/invalid inputs, correct aria-valuemin/max/now, omitted aria-valuenow for indeterminate, accessible label, and reduced motion.

```astro
<Progress value={40} max={100} label="Upload" />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/progress.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `progressVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/progress.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/progress` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check negative/over-max/zero/invalid inputs, correct aria-valuemin/max/now, omitted aria-valuenow for indeterminate, accessible label, and reduced motion.
- [ ] Complete `src/components/Progress/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Progress component` (or `fix: complete Progress component` for existing files).

### Task 27: Accordion

**Files:**
- Create: `src/components/Accordion/Accordion.astro`
- Create: `src/components/Accordion/Accordion.tsx`
- Create: `src/components/Accordion/accordion.variants.ts`
- Create: `src/components/Accordion/accordion.css`
- Create: `src/pages/component-checks/accordion.astro`
- Create: `src/components/Accordion/README.md`
- Behavioral regression location, when applicable: `tests/components/accordion.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `accordionVariants(options: AccordionVariantOptions = {}): string` and matching default-export `Accordion` framework components. items: {id:string; title:string; content:string; disabled?:boolean}[]; multiple?: boolean (default false); defaultOpenIds?: string[].

**DOM and behavior:** Root div.ui.accordion with details per item, summary.title and div.content. Scope single-open synchronization to root; script toggles active classes with open state. React uses state and native toggle events. Disabled summaries prevent pointer/keyboard toggle and use aria-disabled; IDs are required unique within instance. Content strings render escaped.

- [ ] Inspect the installed accordion CSS selectors and compare them to the specified DOM. Document only supported class options in `accordion.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check Enter/Space, initial open IDs, single vs multiple, disabled items, two independent instances, no-JS readable details content, and no duplicate listeners after Astro navigation.

```astro
<Accordion items={[{id:"one",title:"Shipping",content:"Ships tomorrow."}]} />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/accordion.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `accordionVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/accordion.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/accordion` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check Enter/Space, initial open IDs, single vs multiple, disabled items, two independent instances, no-JS readable details content, and no duplicate listeners after Astro navigation.
- [ ] Complete `src/components/Accordion/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Accordion component` (or `fix: complete Accordion component` for existing files).

### Task 28: Tabs

**Files:**
- Create: `src/components/Tabs/Tabs.astro`
- Create: `src/components/Tabs/Tabs.tsx`
- Create: `src/components/Tabs/tabs.variants.ts`
- Create: `src/components/Tabs/tabs.css`
- Create: `src/pages/component-checks/tabs.astro`
- Create: `src/components/Tabs/README.md`
- Behavioral regression location, when applicable: `tests/components/tabs.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `tabsVariants(options: TabsVariantOptions = {}): string` and matching default-export `Tabs` framework components. id: string; items: {id:string; label:string; content:string; disabled?:boolean}[]; defaultValue?: string; variant?: default/pointing/tabular (default tabular).

**DOM and behavior:** Use div with role=tablist menu and button.item role=tab; panels are div.ui.segment role=tabpanel. Instance id prefixes tab/panel IDs. Shared initial selection chooses valid enabled default or first enabled item. Implement automatic activation with Left/Right/Home/End, roving tabindex, aria-selected/controls/labelledby and hidden inactive panels. Render all panels readable before Astro enhancement; React SSR must hydrate consistently.

- [ ] Inspect the installed menu and segment CSS selectors and compare them to the specified DOM. Document only supported class options in `tabs.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check keyboard wrap/disabled skipping, first enabled selection, empty/all-disabled items, independent instances, correct focus after activation and readable content when JavaScript is disabled.

```astro
<Tabs id="settings" items={[{id:"general",label:"General",content:"Settings"}]} />
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/tabs.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `tabsVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/menu.css";
@import "semantic-ui-css/components/segment.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/tabs` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check keyboard wrap/disabled skipping, first enabled selection, empty/all-disabled items, independent instances, correct focus after activation and readable content when JavaScript is disabled.
- [ ] Complete `src/components/Tabs/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Tabs component` (or `fix: complete Tabs component` for existing files).

### Task 29: Modal

**Files:**
- Create: `src/components/Modal/Modal.astro`
- Create: `src/components/Modal/Modal.tsx`
- Create: `src/components/Modal/modal.variants.ts`
- Create: `src/components/Modal/modal.css`
- Create: `src/pages/component-checks/modal.astro`
- Create: `src/components/Modal/README.md`
- Behavioral regression location, when applicable: `tests/components/modal.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `modalVariants(options: ModalVariantOptions = {}): string` and matching default-export `Modal` framework components. id: string; title: string; open?: boolean; defaultOpen?: boolean (default false); closeOnBackdrop?: boolean (default true). React adds onOpenChange?: (open:boolean)=>void; Astro emits bubbling asu:openchange CustomEvent<{open:boolean}>.

**DOM and behavior:** Render native dialog.ui.modal with header/content/actions structure. Use showModal()/close() to retain top-layer focus management, Escape and background inertness; never merely toggle open attr for modal behavior. Token CSS reconciles Semantic display/position/margins and styles ::backdrop. Astro external button[data-asu-modal-open="id"] opens matching dialog; button[data-asu-modal-close] closes its ancestor. React controlled open synchronizes effect with native close/cancel and restores trigger focus; uncontrolled defaultOpen also works. Actions use named slot/ReactNode.

- [ ] Inspect the installed modal CSS selectors and compare them to the specified DOM. Document only supported class options in `modal.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check trigger focus return, Escape, backdrop option, focus containment, controlled open changes, repeated open/close, two instances, accessible title, route cleanup, and reduced motion.

```astro
<Modal id="help" title="Help">Contact support.</Modal>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/modal.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `modalVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/modal.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/modal` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check trigger focus return, Escape, backdrop option, focus containment, controlled open changes, repeated open/close, two instances, accessible title, route cleanup, and reduced motion.
- [ ] Complete `src/components/Modal/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Modal component` (or `fix: complete Modal component` for existing files).

### Task 30: Dialog

**Files:**
- Create: `src/components/Dialog/Dialog.astro`
- Create: `src/components/Dialog/Dialog.tsx`
- Create: `src/components/Dialog/dialog.variants.ts`
- Create: `src/components/Dialog/dialog.css`
- Create: `src/pages/component-checks/dialog.astro`
- Create: `src/components/Dialog/README.md`
- Behavioral regression location, when applicable: `tests/components/dialog.spec.ts`

**Interfaces:** Consumes `cn()` and the foundation styles. Produces `dialogVariants(options: DialogVariantOptions = {}): string` and matching default-export `Dialog` framework components. id: string; title: string; description?: string; confirmLabel?: string (default Confirm); cancelLabel?: string (default Cancel); destructive?: boolean; open/defaultOpen and onOpenChange follow Modal. React onConfirm?: ()=>void; Astro emits bubbling asu:confirm event.

**DOM and behavior:** Compose Modal with Button actions in all four Dialog files; dialogVariants delegates to modalVariants and adds asu-dialog. Astro slot content includes description and default body; React children equivalent. Cancel is initially focused; confirm emits callback/event then closes. No async pending lifecycle or automatic alertdialog role. Import dialog primitive CSS plus Button through composition.

- [ ] Inspect the installed modal CSS selectors and compare them to the specified DOM. Document only supported class options in `dialog.variants.ts`; retain existing exported unions for audited components.
- [ ] Add the fixture's default example below to both labelled framework sections (React uses children/structured props in place of slots). Add explicit examples covering: Check Cancel never confirms, confirm fires once and closes, Escape cancellation, safe initial focus, description association, focus return and independent instances.

```astro
<Dialog id="remove" title="Remove item?" destructive>Removal cannot be undone.</Dialog>
```

- [ ] For behavioral requirements, write the regression at the listed test path and run `npm run test:components -- tests/components/dialog.spec.ts` before the repair/implementation; confirm the failure identifies the missing behavior. Assert user-visible state and native DOM semantics, using the Task 0 region-locator pattern. For static-only cases, record the visual checks in the component doc instead of adding mechanical source tests.
- [ ] Implement the shared option interface and `dialogVariants` using `cn`, native Semantic mappings, and conservative defaults from the contract. Class generation must be pure and identical for both renderers; preserve consumer classes.
- [ ] Add/review these primitive imports, then implement only the token overrides necessary for the specified structure. Reused components may transitively import their own primitives; the foundation must remain free of component imports.

```css
@import "semantic-ui-css/components/modal.css";
```

- [ ] Implement the Astro renderer with typed native attributes, the specified slots, and the shared variant function. Implement the React renderer with equivalent native types, events, and ReactNode regions. For interactive components, implement the stated native/state lifecycle, scoping initialization to each instance and cleaning listeners/effects when removed.
- [ ] Run `npm run check` and `npm run build`, then relevant behavioral tests. Open `/component-checks/dialog` at desktop and 375px width, verify styles and native attributes in both sections, and check focus/reduced motion wherever relevant. Acceptance: Check Cancel never confirms, confirm fires once and closes, Escape cancellation, safe initial focus, description association, focus return and independent instances.
- [ ] Complete `src/components/Dialog/README.md` with actual props/defaults, one complete Astro example and one equivalent React example (including imports), expected child structure, and any framework event differences. Review the task diff; if committing is authorized, stage only this task's paths and use `feat: add Dialog component` (or `fix: complete Dialog component` for existing files).

## Final integration and acceptance

**Create:** `docs/components/README.md` linking every `src/components/<Component>/README.md` and fixture path.
**Review:** `src/styles/variables.css`, `src/styles/semantic.css`, `package.json`, `pnpm-lock.yaml`, `tests/components/`, all component fixtures.

- [ ] Confirm the component list has exactly 30 entries and each has all four core files plus a local `README.md` containing an Astro example and a React example. Reconcile new reusable CSS values into variables.css without moving component selectors to global styles.
- [ ] Run `npm run check`, `npm run build`, and `npm run test:components`. Require zero compiler/build/test errors; record actual commands/results and any environment block separately.
- [ ] Browser-check each fixture in both frameworks. Verify no console/hydration errors, missing fonts/CSS assets, responsive overflow, or DOM nesting warnings. Keyboard-test Checkbox, Radio, Select, Accordion, Tabs, Modal, Dialog, navigation, and links. Emulate reduced motion for every animated primitive.
- [ ] Inspect a production build of a route importing only Button: its CSS must contain reset/site/foundation and button rules, with no unrelated modal/table/accordion rules. Vite may combine shared chunks; inspect the actual CSS linked by that page rather than grepping all dist assets.
- [ ] Scan `src` imports for the full Semantic bundle, jQuery, legacy Semantic JS, and package self-imports; investigate each match, excluding comments/documentation examples. Confirm component imports remain local and variants remain shared.
- [ ] Complete the documentation index with the 30 names from components.md and link each component README and fixture. Record that publishing/export maps and a separate documentation website are outside this implementation scope.

## Self-review of this plan

Coverage: all 30 list entries appear once as component tasks, with foundation repairs in Task 0. Button/Card/Navbar remain audit tasks; no existing API rename is planned. semantic.css is acknowledged as present and preserved. Aliases follow their dependencies: Label before Badge, Message before Alert, Modal/Button before Dialog. Interactive behavior has explicit keyboard, state, and lifecycle acceptance criteria. The plan is complete; implementation and runtime validation have not been executed as part of writing it.
