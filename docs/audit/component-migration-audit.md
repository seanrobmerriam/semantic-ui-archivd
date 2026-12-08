# Component audit for migration

Audit date: 2026-12-07. Scope: all 30 components in `src/components/`.

**Target project:** accessible components that are mostly unstyled but usable out of the box. Styles are scoped: Astro `<style>`, Vue `<style scoped>`, and CSS Modules where scoping isn't built in (React).

**Build approach:** components will be authored once with [Unframework](https://unframework.dev/docs/getting-started/installation), which compiles a single `.uf.tsx` source to React, Vue, Astro and other targets, with one scoped stylesheet per component. Section 6 covers what that changes in this audit.

This report answers three questions for each component:

1. What is worth carrying over?
2. What is broken or inaccessible today?
3. What has to change because the styling model is moving from global Semantic UI classes to scoped styles?

---

## 1. Verification baseline

| Check | Result |
| --- | --- |
| `pnpm check` (astro check) | 0 errors, 0 warnings, 0 hints (171 files) |
| `pnpm build` | Succeeds, 31 pages. 4 upstream warnings for Semantic's invalid `:ActiveHover` selector in `label.css` |
| Playwright (`tests/components`) | 31 / 31 pass |
| Browser probe (Chromium, against the fixture pages) | Confirmed: Input `loading` renders no spinner; disabled link-Buttons are exposed as plain text with no disabled state; two `nav` landmarks per page share the default name "Primary navigation"; list `list-style: none` is applied without `role="list"` |

Dedicated tests exist for 16 of the 30 components. Alert, Message, Badge, Label, Loader, Divider, Segment, Container, Grid, Header, Icon, List, Statistic and Table are covered only by the shared "renders without errors or overflow" fixture test.

---

## 2. Summary verdict

Legend:
- **Port**: keep the markup and logic, then restyle.
- **Port + fix**: port after fixing the listed bugs.
- **Redesign**: the API or structure has to change.
- **Drop / merge**: don't carry it over as its own component.
- **Rewrite**: keep the component name and purpose, but write it from scratch; nothing in the current code is worth porting.

| Component | Verdict | Logic worth keeping | Blocking issues for the new project |
| --- | --- | --- | --- |
| Button | Port + fix | Polymorphic `<button>`/`<a>`, external-link defaults, disabled-link suppression | Disabled/loading `<a>` loses its link role; `loading` sets native `disabled` and drops focus |
| Card | Redesign | Slot/prop regions, link card | Whole-card `<a>` can't hold interactive content; header isn't a heading |
| Navbar | Redesign | `nav` landmark, brand/start/end regions | Default label repeats on every instance; no item subcomponent or `aria-current`; no mobile disclosure |
| Input | Redesign | Native attribute passthrough, `aria-invalid` | No label, help text or error association; `loading` does nothing visually; `class` lands on the inner `<input>` |
| Textarea | Port + fix | Native control, SSR initial value | No label; wraps itself in a fake `div.ui.form` just to borrow styles |
| Form | Port | Native `<form>`, `aria-busy` | No Field/Fieldset primitives; reduced-motion rule kills animation for everything inside |
| Checkbox | Port + fix | Native input + `<label for>`, focus ring on the visual box | `toggle`/`slider` variants lack `role="switch"`; no `indeterminate`; label is string-only |
| Radio | Redesign | Native radio | Needs a RadioGroup with `<fieldset>`/`<legend>`; a single radio isn't a useful component |
| Select | Port + fix | Native `<select>`, placeholder handling, multiple | No label; borrows the 26 KB `form.css` via a fake form wrapper |
| Modal | Port + fix | Native `<dialog>` + `showModal()`, focus return, backdrop policy, custom-element lifecycle | Title isn't a heading; no visible close button; Astro `open` acts only as an initial value; React controlled state can desync |
| Dialog | Port + fix | Confirm/cancel flow, Cancel autofocus | Should be `role="alertdialog"`; backdrop-click dismissal is on by default; confirm can't be async |
| Table | Port | Native table, caption/head/foot regions | No overflow wrapper; adds `unstackable` by default |
| Alert | Merge into Message | Role choice by severity | `role="alert"`/`status` on server-rendered content usually isn't announced |
| Message | Port | Header region | Header isn't a heading |
| Badge | Drop / merge | none (pure alias of Label) | Duplicate API |
| Label | Port, rename | Link/span polymorphism, detail slot | The name clashes with form `<label>`; rename to Tag/Badge |
| Breadcrumb | Port + fix | `aria-current`, single-current validation, hidden dividers | No `<ol>`/`<li>` structure |
| Pagination | Port + fix | `paginationItems` / `paginationBounds` (bounded, well tested) | English-only labels; links only (no `onPageChange` mode); function prop can't cross an Astro→React island boundary |
| Loader | Port + fix | `role="status"` with visible text | Live region is inserted together with its content, so it isn't announced; children ignored |
| Divider | Port | `<hr>` vs labelled separator | `hidden` prop shadows the native `hidden` attribute |
| Segment | Rewrite as `Surface` | none | Always renders `<section>` (no `as`); a styled box with no behaviour. See 4.1 |
| Container | Rewrite | none | One CSS rule today; rewrite as a token-driven primitive. See 4.1 |
| Grid | Rewrite | none | Depends on consumer-authored `.column` classes, which scoped styles can't target. Rewrite on native CSS grid. See 4.1 |
| Header | Port, rename | `level` separate from `size`, subheader | Rename to Heading |
| Icon | Redesign | decorative vs labelled contract (throws if unlabelled) | Icon font: 81 KB CSS + font files; free-form `name` string |
| List | Port + fix | `ol`/`ul` switch | `list-style: none` without `role="list"` removes list semantics in Safari/VoiceOver |
| Statistic | Port | value/label | Children silently dropped; consider `<dl>` or `<figure>` |
| Progress | Port + fix | `normalizeProgress`, progressbar ARIA | `indicating` never colours; indeterminate looks like 35 % determinate; Astro `style` object serialised wrongly |
| Accordion | Port + fix | `<details>`/`<summary>` progressive enhancement, single/multiple mode | Content is string-only; single mode can use native `<details name>` |
| Tabs | Port + fix | APG keyboard model, `nextTabIndex`, progressive enhancement | Wrapper receives `aria-label` too; client script pulls in tailwind-merge; content is string-only; requires `id` |

---

## 3. Cross-cutting findings

These apply to most or all components and matter more for the migration than any single bug.

### 3.1 The styling model doesn't survive scoping as-is

- **Variants are global class strings.** Each `*.variants.ts` returns strings like `"ui primary button"` that only work because Semantic's global stylesheet matches them. Under CSS Modules the class names are hashed; under Astro/Vue scoping they gain a scope attribute. The *mapping tables* are reusable. The *output format* should change to data attributes (`data-variant="primary" data-size="sm"`). Scoped CSS can target those, consumers can read them, and they don't need class merging.
- **Consumers write inner Semantic classes by hand.** Navbar items (`a.item`), Grid columns (`.column`), List items (`li.item`), the Card `extra` region and Message content all rely on consumers adding classes the component's stylesheet then matches. Scoped styles can't reach consumer markup without `:global()` (Astro), `:deep()` / `:slotted()` (Vue) or `:global` (CSS Modules). Either add subcomponents (`NavbarItem`, `ListItem`, `GridColumn`) or style by element/attribute, for example `[aria-current="page"]`.
- **Semantic CSS weight.** Per-component imports work (the build confirms Button pages don't ship Modal CSS), but the primitives are heavy: `button.css` is 92 KB, `icon.css` is 81 KB plus five font formats ×2 families, `menu.css` 40 KB, `form.css` 26 KB. Select and Textarea each pull in all of `form.css` for one control. For a "mostly unstyled" library, write small scoped base styles from the `--asu-*` tokens instead of carrying Semantic forward.
- **Specificity.** The overrides fight Semantic with `!important` (outline Button, Tabs `[hidden]`, the reduced-motion blocks). In the new project, wrap base styles in `:where()` or `@layer` so consumers can override without `!important`.
- **Reduced motion is too broad.** Form, Input, Textarea, Select, Checkbox, Radio, Accordion and Tabs set `transition: none !important; animation: none !important` on *every descendant*. That reaches into unrelated components nested inside them. Scope each rule to the component's own animated parts. Scoped styles will enforce this anyway.
- **`tailwind-merge` ships to the client.** `cn()` = `twMerge(clsx())`. The `cn` chunk is 27 KB minified (8.5 KB gzip) and loads with every hydrated React island and the Astro Tabs script (via `tabs.variants.ts`). With data-attribute variants and scoped styles you need at most `clsx`. Keep Tailwind merging as an optional consumer concern.

### 3.2 Accessibility gaps that repeat

- **No field primitive.** Input, Textarea and Select take no label, description or error message, so accessible naming falls entirely on the consumer. Checkbox and Radio take a label but no description or error. The new project needs a `Field` (label + control + help + error, wired with `aria-describedby`/`aria-errormessage`) and a `Fieldset` (`<fieldset>` + `<legend>`, used by RadioGroup and checkbox groups).
- **Live regions rendered with their content.** Alert (`role="alert"`/`status`) and Loader (`role="status"` toggled with `hidden`) put the region and its text into the DOM at the same moment. Screen readers announce only *changes* inside a region that already exists. Either render an empty persistent region and update its text, or document these as static landmarks and add a separate announcer utility.
- **`aria-disabled` on anchors without `href`.** Button (link mode) and Pagination (Previous/Next) remove `href` when disabled. An `<a>` without `href` has no link role, so `aria-disabled` is ignored. The probe shows the disabled link-Buttons exposed as plain text. Use `role="link"` + `aria-disabled="true"` (keep `tabindex="-1"` if they should be skipped), or render a `<span>`.
- **Titles aren't headings.** Card header, Modal title and Message/Alert header render as `div.header`. Screen-reader users can't navigate to them. Accept a `headingLevel` (or render `h2` by default inside dialogs).
- **Hard-coded English.** "Previous", "Next", "Page N", "Primary navigation", "Tabs", "Breadcrumb", "Pagination", "Loading", "Confirm", "Cancel". Make every user-facing string a prop with a default.
- **Generic default landmark labels.** Navbar defaults every instance to "Primary navigation", and Tabs to "Tabs". Duplicate landmark names are an axe failure. Make the label required, or leave it out when the consumer doesn't give one.

### 3.3 API and framework consistency

- **Exports are inconsistent.** Button, Card and Navbar have named + default exports; the other 27 React components are default-only. Pick named exports for tree-shaking and Vue/React parity.
- **`class` target varies.** Most components put `class` on the root. Input, Textarea, Checkbox, Radio and Select put it on the inner control and use `wrapperClass` for the root. Choose one rule; root + `inputProps`/`controlClass` is the common convention.
- **IDs are required where they could be generated.** Modal, Dialog, Tabs, Checkbox and Radio require `id`. React has `useId`; Vue 3.5 has `useId`. Astro can generate one at render time. Make `id` optional.
- **Refs.** No React component types `ref`. React 19 passes `ref` through `...props`, but the prop types (`ButtonHTMLAttributes` etc.) don't include it. Use `ComponentPropsWithRef<'button'>`.
- **String-only content.** Accordion `items[].content`, Tabs `items[].content`, Statistic, Loader `label` and Checkbox/Radio `label` accept strings only. Real use needs rich content: accept `ReactNode` / slots, or a compound API (`<Tabs.Panel>`).
- **Children silently dropped.** Loader, Statistic and Icon destructure `children` and discard it.
- **Function props across hydration.** Pagination's `hrefForPage` can't be passed from an `.astro` page to a hydrated React island because functions don't serialise. Offer `hrefTemplate="/page/{page}"` as well.
- **Astro source formatting.** Accordion, Tabs, Modal, Dialog, Pagination, Breadcrumb and several form components are written as single-line minified templates. Reformat before porting so reviews are possible.
- **No Vue implementations.** The target lists Vue. The shared pure logic in `*.variants.ts` is framework-free and can be reused directly. The Astro custom elements (`asu-modal`, `asu-tabs`, `asu-accordion`, `asu-confirmation`) are close to framework-agnostic and could become the Vue behaviour layer too.

### 3.4 Shared logic worth extracting as-is

These are pure, small and mostly tested. Move them into a framework-neutral `core` package:

- `paginationItems`, `paginationBounds` (Pagination): bounded iteration and safe-integer clamping.
- `normalizeProgress` (Progress).
- `nextTabIndex`, `initialTab` (Tabs).
- `initialOpenIds` (Accordion).
- `validateBreadcrumb` (Breadcrumb).
- External-link defaults (Button, Card, Label, Breadcrumb repeat the same `target`/`rel` logic four times): one `linkAttributes(href, {target, rel})` helper.
- The `asu-modal` controller: `showModal()`, trigger capture and focus return, backdrop-click geometry, `AbortController` cleanup on disconnect.
- `isExternalUrl` should also treat protocol-relative `//host` URLs as external; it currently checks only `http://` and `https://`.

### 3.5 Platform features to adopt during migration

- `<details name="group">` gives native exclusive accordions in all current browsers, so Accordion single mode no longer needs JS.
- `<dialog closedby="any">` gives native light-dismiss where supported; keep the geometry fallback.
- Scroll locking while a modal is open (`html:has(dialog[open]:modal) { overflow: hidden }`). Today the page behind an open Modal still scrolls.

---

## 4. Per-component findings

Unless a finding says "probe-confirmed", it comes from reading the source.

### Button
- **Keep:** the polymorphic API (`href` → `<a>`), `type="button"` default, external-link defaults, suppressing `onClick`/`onKeyDown` while disabled, and the tests for it.
- **Bug (probe-confirmed):** a disabled or loading link-Button drops `href` but keeps `aria-disabled`; with no link role, assistive tech sees plain text.
- **A11y:** `loading` sets the native `disabled` attribute. If the button had focus (it usually does: the user just clicked it), focus falls to `<body>`. Use `aria-disabled="true"` + `aria-busy` and block activation in the handler instead.
- **A11y:** icon-only buttons (`icon`) don't require `aria-label`; add a type-level or runtime check like Icon's.
- **API:** the default `variant` is `"primary"`; the project convention says `"default"`. A neutral default fits an unstyled library better.
- **Styles:** the outline variant uses five `!important`s to beat Semantic `basic`. Focus styles repeat the global `:focus-visible` rule.

### Card
- **Keep:** region slots/props (image, header, meta, description, extra) and the `article` default.
- **A11y:** link cards wrap everything in one `<a>`. The accessible name becomes the whole card text, and anything interactive in `extra` would be nested interactive content (invalid HTML). Use the "block link" pattern instead: real heading containing the link, plus a `::after` overlay to make the whole card clickable.
- **A11y:** `header` renders `div.header`; add `headingLevel`.
- **API:** the Astro default slot is always wrapped in `.description`, so there's no way to put free content directly in `.content`. In React, `children={false}` still renders an empty `.description` because of the `!= null` check.
- **Motion:** the hover `translateY` is disabled under reduced motion. Keep that.

### Navbar
- **Bug (probe-confirmed):** every instance defaults to `aria-label="Primary navigation"`; the fixture page has two landmarks with that name.
- **CSS/markup drift:** `navbar.css` styles `.asu-navbar__start`, but neither implementation renders that wrapper. The `start` content is output bare.
- **Missing:** an item component (or documented `aria-current="page"` usage). Today `.active.item` is a purely visual class. There's also no mobile disclosure (menu button with `aria-expanded`); `stackable` only stacks.
- **API:** the `tabular`/`pointing` variants make a `<nav>` look like tabs, which invites misuse; Tabs exists for that.
- **Scoping:** the most affected component. All item styling targets consumer markup.
- Inverted hover colours are hard-coded `rgb()` values rather than tokens.

### Input
- **Bug (probe-confirmed):** `loading` adds the `loading` class, but Semantic draws the spinner on `> i.icon`, and no icon is rendered, so nothing appears. Only `aria-busy` changes.
- **Bug:** `leading`/`trailing` content isn't laid out, because Semantic needs `left icon` / `labeled` / `action` classes on the wrapper, and those are never added.
- **A11y:** no label, description or error wiring (see 3.2). `aria-busy` on an `<input>` has little effect.
- **API:** `class` goes to the `<input>`; `size` is renamed `nativeSize`. Both differ from the rest of the library.

### Textarea
- Wraps itself in `div.ui.form > div.field` purely to inherit Semantic form styles. Inside a `<Form>` this gives nested `.ui.form`. It also imports all of `form.css`.
- No label (see 3.2). The Astro initial value is safely escaped (tested).

### Form
- A thin wrapper over a native form: native validation and reset are preserved (tested).
- `state="success|warning|error"` only toggles Semantic message visibility; nothing links a summary to fields. Add an error-summary pattern with focus management, or drop `state`.
- The reduced-motion rule disables all animation inside the form (see 3.1).

### Checkbox
- **Keep:** native input, `<label for>`, focus ring drawn on `label::before` (the visual box).
- **A11y:** `toggle`/`slider` look like switches, but they're exposed as checkboxes. Add `role="switch"` for those variants, or make Switch its own component.
- **Missing:** `indeterminate` (DOM property only, so it needs a ref/effect), description and error.

### Radio
- A standalone radio. Grouping, `name`, the legend and arrow-key behaviour are left to the consumer (native arrows do work, and that's tested). Replace with `RadioGroup` built on `<fieldset>`/`<legend>`, taking `options` or child `Radio`s.

### Select
- A native `<select>`, which is the right call; it avoids Semantic's JS dropdown.
- The placeholder becomes a disabled empty option when `required`. With `multiple`, the placeholder option still renders as a selectable list row.
- No label. Pulls in `form.css` through a fake form wrapper.

### Modal
- **Keep:** native `<dialog>` + `showModal()` (top layer, inert background, Escape), trigger focus return, backdrop policy, one listener per instance across reconnects (tested).
- **A11y:** the title is `div.header`; render a heading. There's no visible close button, only Escape and backdrop. A visible close control should be built in (with a configurable label).
- **API (Astro):** `open` and `defaultOpen` both only set the initial state; `open` isn't reactive. Pick one name. Opening is by `data-asu-modal-open="<id>"` buttons. The trigger gets no `aria-haspopup="dialog"` and no `aria-controls`; consider adding both.
- **Bug (React, controlled):** if the dialog closes natively (for example a `<form method="dialog">` inside it) and the parent keeps `open={true}`, the `<dialog>` is closed while state says open. The effect doesn't rerun because `isOpen` didn't change. Re-open, or always sync in `onClose`.
- **Missing:** page scroll lock (see 3.5).

### Dialog (confirmation)
- Built on Modal + Button: good reuse, but port Modal first.
- **A11y:** a confirmation should be `role="alertdialog"`. `closeOnBackdrop` defaults to `true`, so a stray click dismisses a destructive confirm; default it to `false` here.
- **API:** `onConfirm` is fire-and-close. Support a returned Promise with a loading state, and the option to keep the dialog open on failure. The Astro version emits an `asu:confirm` DOM event; document it as the public contract.

### Table
- Native table with caption/head/foot regions. Good.
- Adds `unstackable` unless `stackable` is set. There's no horizontal-scroll container, so wide tables overflow on mobile. Provide a scroll wrapper (`role="region"`, `aria-label`, `tabindex="0"` so keyboard users can scroll).
- `selectable` adds row hover styling that suggests interactivity without any.

### Alert and Message
- Alert = Message + an automatic `role` (`alert` for error/warning, `status` otherwise). Merge into one component with an explicit `live` prop.
- Live-region timing problem (see 3.2). Making warnings `role="alert"` is also aggressive for static content.
- Header isn't a heading. No dismiss action. No icon slot.

### Badge and Label
- Badge is a pure alias of Label: same classes, no added behaviour. Keep one.
- "Label" clashes with the form-label concept an accessible library needs. Rename to `Tag` (or `Badge`).
- `pointing` is exposed on Label but not on Badge, which is the only difference.
- Upstream `label.css` triggers the four build warnings (`:ActiveHover`).

### Breadcrumb
- **Keep:** `aria-current="page"`, the at-most-one-current validation, `aria-hidden` dividers, external-link defaults.
- **A11y:** use `<ol>` + `<li>` (WAI-ARIA breadcrumb pattern) so screen readers announce position and count.
- React keys are array indexes.

### Pagination
- **Keep:** `paginationItems` / `paginationBounds` (clamping, bounded sibling counts, tested for huge totals).
- **A11y:** the disabled Previous/Next are href-less anchors with `aria-disabled` (see 3.2). Items aren't in a list. Ellipses are hidden, so screen-reader users don't hear that pages were skipped; acceptable, but consider visually hidden "more pages" text.
- **API:** links only. React apps commonly need a button mode with `onPageChange`. Labels are English-only.

### Loader
- `role="status"` plus visible text is right, but the region appears and disappears with `hidden`, so changes aren't announced (see 3.2).
- Always adds Semantic's `text` class. `children` is ignored. Reduced motion stops rotation but keeps the indicator. Keep that.

### Divider
- `<hr>` for plain dividers, `div[role=separator]` for labelled ones (Chromium exposes the label as its name).
- The prop name `hidden` (Semantic's invisible spacer) shadows the global HTML `hidden` attribute, so consumers can't pass native `hidden`. Rename to `spacer` or `invisible`.

### Segment, Container, Grid
- Layout-only; no behaviour, keyboard handling or ARIA logic to port, and only the shared fixture test covers them.
- Segment always renders `<section>`. Without an accessible name a section isn't a landmark, but authors may assume it is.
- Grid depends on consumer-written `.column` / `.row` classes and Semantic's word-number classes (`"twelve column"`), which scoped styles and CSS Modules can't reach.
- Container is a single `max-width` rule.
- Stripped of Semantic's visuals, each is a `<div>` with one or two declarations, while still shipping all of Semantic's `grid.css` / `segment.css` / `container.css`.
- **Verdict:** rewrite all of them as new layout primitives (4.1), not ports.

### 4.1 Layout primitives (rewrite)

Rewrite the layout helpers as a small family of new components. Each one owns all of its styles, so scoping works naturally. With Unframework (section 6) that is one scoped stylesheet per component for every target. None of them asks consumers to write inner classes. They're static, so they're the best first fit for Unframework's Astro target, which renders on the server only.

Shared design rules:

- **Polymorphic element prop**, defaulting to `div`. Name it `element`, not `as`: Unframework reserves `as` (UF2003, see 6.4). Allowed values are limited to sensible elements (`div`, `section`, `article`, `main`, `header`, `footer`, `aside`, `ul`, `ol`). Never default to a landmark or sectioning element.
- **Spacing props take token steps, not CSS lengths:** `gap={4}` maps to `var(--asu-space-4)`. Steps follow the existing scale (0, 1, 2, 3, 4, 5, 6, 8, 10, 12).
- **Implementation:** the shared logic maps props to CSS custom properties (`--asu-stack-gap`) and data attributes (`data-align="center"`) in the component's `.uf.tsx` source. Its stylesheet is a few lines that read them. Unframework emits the same scoped CSS for every target; a parity test should still compare computed styles across the compiled outputs.
- **Overrides:** put base rules in `@layer asu`, so any unlayered consumer CSS wins without `!important`.
- **Style merging:** merge the component's custom properties with the consumer's `style` prop. Handle both string and object `style` in Astro: the current Progress serialiser gets objects wrong.
- **Lists:** when `element` is `ul` or `ol`, reset markers and padding and add `role="list"`, so Safari/VoiceOver keeps list semantics (the List bug in section 4).

| Primitive | Replaces | Props (defaults) | Core CSS |
| --- | --- | --- | --- |
| `Container` | Container (`ui container`, `text`, `fluid`) | `size`: `prose` \| `sm` \| `md` \| `lg` \| `full` (`lg`); `padding` (4); `element` | `width: 100%; max-width: var(--max); margin-inline: auto; padding-inline: var(--pad)`. `prose` replaces Semantic's `text` container (~65ch). Drop `textAlign`; it's a CSS concern. |
| `Stack` | ad-hoc vertical spacing, `.asu-stack` utility | `gap` (4); `align`: `start` \| `center` \| `end` \| `stretch` (`stretch`); `element` | `display: flex; flex-direction: column; gap; align-items` |
| `Cluster` | inline groups (button rows, tags), `.asu-cluster` utility | `gap` (3); `align`: `start` \| `center` \| `end` \| `baseline` (`center`); `justify`: `start` \| `center` \| `end` \| `between` (`start`); `wrap` (`true`); `element` | `display: flex; flex-wrap; gap; align-items; justify-content` |
| `Grid` | Grid (`ui grid`, `N column`, `stackable`, `doubling`) | `columns` (max columns, 1–12); `minItemWidth` (CSS length); `gap` (4); `element` | Native CSS grid. With `columns`: `repeat(auto-fill, minmax(min(100%, max(var(--min, 0px), (100% - (var(--cols) - 1) * var(--gap)) / var(--cols))), 1fr))`, so it never exceeds `columns` and wraps when tracks would be narrower than `minItemWidth`. That one formula replaces `stackable` and `doubling` and doesn't need breakpoints. With only `minItemWidth`: `repeat(auto-fill, minmax(min(100%, var(--min)), 1fr))`. Children need no classes; spans are left to consumer CSS. |
| `Surface` | Segment (`ui segment`, `raised`, `basic`, `padded`, `compact`) | `variant`: `outline` \| `raised` \| `plain` (`outline`); `padding` (4); `element` | `background: var(--asu-color-surface); border: 1px solid var(--asu-color-border); border-radius: var(--asu-radius-md); padding`. `raised` adds `--asu-shadow-md`. |

Dropped on purpose:

- **Segment `loading`:** pair `Surface` with `Loader` and `aria-busy` on the region that's updating.
- **Segment `stacked` / `piled`:** pure decoration.
- **Colour props:** use tokens or consumer CSS.
- **Grid `divided` / `relaxed` / `centered`:** `gap` and consumer CSS cover these.

Overlap to resolve: `src/styles/utilities.css` already has `.asu-stack`, `.asu-cluster` and `.asu-container`. Keep either the utilities or the components as the documented API. Components are the better fit for scoped styling. If the utilities stay, have them read the same tokens so the two can't drift.

Tests to write with them: computed-style parity between frameworks, Grid column counts at 1280px and 375px, a consumer class overriding the layered base, and `role="list"` when rendered as `ul`/`ol`.

### Header
- **Keep:** visual `size` is independent of `level` (default `h2`), and the subheader is a `span` so the heading content stays valid.
- Rename to `Heading`, to avoid confusion with the `<header>` landmark.

### Icon
- **Keep:** the contract. Decorative icons are `aria-hidden`; meaningful ones need a label and throw without one.
- **Replace:** the Semantic icon font (81 KB CSS + font files, unvalidated `name` string, `<i>` element) with inline SVG. That also removes the font-loading flash and gives typed names.
- `disabled` on a decorative icon has no meaning; drop it.

### List
- **A11y (probe-confirmed precondition):** Semantic sets `list-style-type: none`, and the component doesn't add `role="list"`. Safari/VoiceOver then stops announcing it as a list. Add `role="list"` when markers are hidden.
- Items are consumer-authored `li.item`; scoped styles need an item subcomponent or element selectors.

### Statistic
- Simple and correct. `children` is silently dropped. A `<dl>`-based structure (label as `dt`, value as `dd`) would read better and keep the same visual order via CSS.

### Progress
- **Keep:** `normalizeProgress` (clamps NaN, Infinity, negatives and bad `max`), progressbar ARIA, the tests.
- **Bug:** `indicating` never changes colour. Semantic's selectors need `data-percent` on the root (`.ui.indicating.progress[data-percent^="1"] .bar`), and it's never set.
- **Bug (Astro):** a `style` object is serialised with camelCase keys (`backgroundColor:red`), which isn't valid CSS; strings work.
- **UX/a11y:** indeterminate state renders a pulsing 35 % bar that looks determinate. Use a moving or striped full-width bar.
- **A11y:** `aria-label` repeats the visible `.label` text; use `aria-labelledby` pointing at it.

### Accordion
- **Keep:** `<details>`/`<summary>`, so it works without JS; the custom element only adds single-open behaviour and `active` classes.
- Single mode can use `<details name="...">` with no JS (see 3.5).
- `title`/`content` are strings only (the main reuse blocker). Disabled items use `aria-disabled` on `summary` and stay focusable, which is fine.
- No heading wrapper for item titles. That's acceptable with `details`, but offer `headingLevel` for document outline.

### Tabs
- **Keep:** the APG automatic-activation keyboard model (arrows, Home and End; disabled tabs skipped), panel association, and progressive enhancement. Without JS all panels stay visible.
- **Bug:** `aria-label` from the props is spread onto the outer `div` *and* applied to the tablist; `aria-label` on a generic `div` is prohibited. Remove it from the wrapper spread.
- **Bundle:** the Astro client script imports `tabs.variants.ts`, which imports `cn`, so ~27 KB of tailwind-merge ships to run `nextTabIndex`. Move the pure helpers into a file with no `cn` import.
- `tabsVariants` accepts `variant` but ignores it. The type includes `"default"`, but the default value is `"tabular"`.
- Before JS runs, the markup claims `role="tablist"` while showing every panel. React does the same before hydration (the `enhanced` flag), and permanently if rendered without a `client:` directive. Consider adding the roles only once the script has run.
- React focuses the next tab with `document.getElementById`; use refs, which also works inside shadow roots.
- Horizontal only (no `orientation`). Content is string-only. `id` is required.

---

## 5. Suggested migration order

1. **Foundations:** tokens (`--asu-*` is a good start; keep it), `:where()`/`@layer` base, link helper, ID helper, pure logic from 3.4. Drop `tailwind-merge` from the runtime path.
2. **Field primitives:** Field, Fieldset, then Input, Textarea, Select, Checkbox (+ Switch), RadioGroup.
3. **Actions:** Button (fix link-disabled and loading focus), Link.
4. **Overlays:** Modal (heading, close button, scroll lock, controlled sync), then Dialog as `alertdialog`.
5. **Disclosure:** Accordion (`details name`, rich content), Tabs (compound API, wrapper label fix).
6. **Navigation:** Breadcrumb (`ol`), Pagination (i18n, button mode), Navbar (items, `aria-current`, required label, mobile disclosure).
7. **Display:** Message (merged Alert, live prop), Tag (merged Label/Badge), Heading, Table (scroll region), Progress, Loader, Divider, List, Statistic, Card (block-link pattern), Icon (SVG).
8. **Layout primitives (new, section 4.1):** Container, Stack, Cluster, Grid and Surface, replacing Container, Grid and Segment. They have no dependencies, so they can also be built first, alongside the foundations, and used by the other components' docs and fixtures.

For each component, the existing Playwright specs are worth porting alongside the code. They encode the behaviour that has already been verified: disabled activation, focus return, keyboard models, native reset and validation.

---

## 6. Building with Unframework

Source: the Unframework docs (installation, introduction, props, styles, styling engines, targets, events, state, slots, bundler plugin, changelog), read on 2026-12-07. Not read yet: the template refs and semantics pages, and the GitHub repository.

### 6.1 What it changes

- **One source per component instead of one per framework.** A `.uf.tsx` file compiles at build time (nothing runs in the browser) to native React, Vue, Svelte, Angular, Solid, Qwik and Astro components. The paired `X.astro` + `X.tsx` files and their parity drift go away; the paired Playwright fixtures become checks on the compiled outputs.
- **No CSS Modules fallback needed.** A component imports one sibling `.css` file. The compiler scopes it with Vue's algorithm (a `data-uf-<hash>` attribute) and every target loads that same scoped file. `@layer`, `@media`, custom properties, `:deep()`, `:slotted()` and `:global()` are supported. That covers the recommendations in 3.1: layered base styles, and `:slotted()` for consumer-authored markup such as Navbar items.
- **CSS restrictions:** plain CSS only (no Sass, Less, PostCSS sources or `@apply`), and no bare `:root`, `html` or `body` selectors in component sheets. The `--asu-*` tokens and reset therefore stay in a global stylesheet outside the components.
- **No callback props.** Unframework rejects function props (diagnostic UF1002: "use an event or a slot"). That settles two findings:
  - Pagination's `hrefForPage` becomes `hrefTemplate` (string) or a scoped slot for each item.
  - Dialog's `onConfirm` becomes an event: declared once with `defineEmits`, it compiles to an `onConfirm` prop in React and `@confirm` in Vue. Async confirm (section 4) needs a different design, such as a `pending` prop the parent sets.
- **Slots and events map per target:** `defineSlots` compiles to `children` and named props in React, `<slot>` and `#name` in Vue, and named `<slot>`s in Astro. That matches the region APIs Card, Message, Table and Modal already have.
- **The variants layer moves into the component.** Variant mapping tables still apply. They now output data attributes and custom properties inside the `.uf.tsx` file instead of class strings in a separate `*.variants.ts`, and `cn()`/`tailwind-merge` drops out entirely.

### 6.2 The Astro target is static-only

This is the main constraint. The docs say Astro components "render on the server only": state is a constant of its initial value, event listeners are dropped, refs, watchers and lifecycle hooks never run, "nothing hydrates", and the Astro target has no client-side script. The docs don't say whether a component compiled to React or Vue can be used as an Astro island with `client:*`.

Sorting the audited components by how much they need the client:

| Fit on the Astro target | Components |
| --- | --- |
| **Fully static, good fit** | Container, Stack, Cluster, Grid, Surface, Heading, Divider, Tag (Label/Badge), Message, Statistic, Table, List, Breadcrumb, Card, Progress, Loader, Icon (SVG), Pagination (link mode), Form, Field, Input, Textarea, Select, Checkbox, RadioGroup |
| **Static with native behaviour** | Accordion: `<details name>` gives single and multiple modes with no script (3.5). Button: disabled and loading states are attributes; the click suppression in the current code only matters for consumer handlers, which Astro drops anyway. |
| **Needs a client-side behaviour layer** | Modal, Dialog, Tabs, Navbar mobile disclosure, Pagination button mode |

For the last group, keep the approach this repository already uses in Astro: small custom elements (`asu-modal`, `asu-tabs`, `asu-confirmation`) that enhance server-rendered markup. Ship them as a separate framework-free script that the Astro output includes, and keep the React and Vue outputs on the compiler's own state and events. The custom elements are already isolated and tested, so they're worth porting as they are.

### 6.3 Risks to settle before committing

- **Maturity.** The docs say Unframework "is in early development". The changelog shows 0.2.0 as the first npm release on 15 November 2026, and npm had 0.7.2 by 7 December 2026, so it's about three weeks old and moving fast. Pin an exact version and expect breaking changes.
- **License.** *Resolved by the spike:* MIT, per the npm metadata of `@uxfront/unframework` and `@unframework.dev/unplugin`.
- **Packages.** Install `@uxfront/unframework` and `@unframework.dev/unplugin`. The docs warn that the unscoped `unframework` package on npm belongs to another project.
- **Toolchain.** *Answered by the spike:* `astro check` still refuses TypeScript 7, but TypeScript 6 type-checks `.uf.tsx` sources and the compiler doesn't need `tsc`, so this repository can stay on 6. `@unframework.dev/unplugin` pins exact peers (Astro 7.4.13, Vite 8.3.8), so the main app would move from Astro 7.3.2 to 7.4.x.
- **Attribute passthrough.** *Answered by the spike:* undeclared attributes fall through to the root element only. There's no `useAttrs` for forwarding them to an inner element, which matters for every field component (6.4).
- **Cascade order.** The docs warn that Angular and Qwik load stylesheets in a different order (UF4002). That doesn't matter for React, Vue or Astro, but it's another reason to keep base styles in `@layer`.

### 6.4 Spike results: Stack and Checkbox

The spike in [`spikes/unframework/`](../../spikes/unframework/README.md) built `Stack` and `Checkbox` once as `.uf.tsx`, compiled them to Astro, React and Vue, and rendered all three on one page (React and two Vue islands hydrated with `client:load`). 32 Playwright checks pass.

**Confirmed:**
- **Identical accessibility.** Every target produced a string-identical accessibility tree: labels, descriptions and errors, `aria-invalid`, `role="switch"`, disabled and required states.
- **Native behaviour.** Label clicks, keyboard toggling, focus rings and `FormData` submission work everywhere.
- **No-JS Astro output.** The Astro output ships no script and still works natively.
- **Unique ids across islands.**
- **Scoping.** One scoped sheet per component serves every target, and `@layer` overrides behave as section 3.1 recommends.
- **Small output.** Component JS is about 1.6 KB gzipped per island.

**Gaps to design around:**
1. **Attributes only reach the root.** A wrapper component like Checkbox can't forward a consumer's `aria-describedby`, `autocomplete` or `form` to its `<input>`. Field components need an explicit, shared list of forwarded attributes, or upstream support for `useAttrs`.
2. **No uncontrolled initial value in React.** A `checked` model in React is always controlled, so `checked` without a handler locks the box, while Astro and Vue let it toggle. Add explicit `defaultChecked` / `defaultValue` props.
3. **Form reset desync.** A native form reset desyncs a bound model in React and Vue. Handle `reset` in `onMounted`.

**API consequences:**
- **`as` is a banned prop name** (UF2003), so section 4.1's polymorphic prop becomes `element`.
- **`checked` must be bound with `v-model`** (UF1002), not set as an attribute.
- **Prefer models over separate `change` events.** A component `change` event shadows React's `onChange`.
- **Pick one consumption mode per Astro app.** The Astro integration and CLI-built output conflict there (the integration claims `*.uf.tsx.css` ids), so ship the library with `unframework build --package`.

**Verdict:** adopt it for static and native-control components, with the three gaps handled in the shared field design. Next spike: `--package` output consumed from a separate app, plus one interactive component (Tabs) whose Astro behaviour comes from a custom element (done, section 6.5).

### 6.5 Spike results: Tabs with a custom element

The same spike added `Tabs` as `.uf.tsx`, with a `value` model, `defaultValue`, a `panel` slot and the APG keyboard model. Its static Astro output is wrapped in a hand-written `<asu-tabs>` element (about 0.9 KB gzipped). 28 more Playwright checks pass. See the [spike README](../../spikes/unframework/README.md#tabs-astro-behaviour-from-a-custom-element).

**Confirmed:**
- **Identical accessibility and behaviour.** Astro with the element, React and Vue give string-identical accessibility trees, and pass the same click, keyboard, focus, model and slot tests.
- **No-JS fallback.** Without JavaScript every panel stays readable.
- **`defaultValue` beside a model** gives an uncontrolled start in every target, including React. That confirms the fix for gap 2 in section 6.4.
- **State lives in ARIA and `data-state`.** The scoped CSS styles it, so the element never needs the scope hash.
- **The pure logic is shared.** `tabs-logic.ts` is copied beside each output and imported by the element, so the keyboard model exists once.

**Costs:**
- **The event wiring is written twice**, once in the source for React and Vue and once in the element for Astro.
- **The element depends on a markup contract the compiler doesn't check.** Cross-target tests are what catch a break.
- **`hidden` can't be bound** (UF1002), so panels are hidden with CSS on `data-state`.
- **Astro's `value` is only the initial selection.** After that, use the element's `value` property and its `asu-tabs-change` event.

**Verdict:** use this pattern for interactive components that need behaviour in Astro, and use a native platform feature instead wherever one exists (`<dialog>`, `popover`, `<details name>`). Make three things rules: state in ARIA and `data-*` attributes, pure logic in a shared module, and one test suite run against every target.

