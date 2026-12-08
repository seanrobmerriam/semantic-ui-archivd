# Unframework spike: Stack, Checkbox and Tabs

Run on 2026-12-07. Question: can [Unframework](https://unframework.dev) produce the Astro, React and Vue versions of this library's components from a single source, without losing accessibility or scoped styling?

**Answer:** yes, with three gaps that need design decisions (listed under "What doesn't" below). Every target produced an identical accessibility tree. The scoped CSS worked the same everywhere, and the Astro output needs no JavaScript.

## What's here

| Path | What it is |
| --- | --- |
| `src/components/Stack/Stack.uf.tsx`, `Stack.css` | Layout primitive from the audit (section 4.1): polymorphic element, token gap, alignment, `role="list"` for `ul`/`ol` |
| `src/components/Checkbox/Checkbox.uf.tsx`, `Checkbox.css` | Native checkbox with label, description, error, `switch` variant, `checked` model and `change` event |
| `generated/` | Output of `unframework build` for `astro`, `react` and `vue`, committed so it can be reviewed. Don't edit it; rebuild instead. |
| `src/pages/index.astro` | One page rendering the Astro output, a React island and two separate Vue islands with the same examples |
| `tests/spike.spec.ts` | 32 Playwright checks across all four sections |
| `src/components/Tabs/Tabs.uf.tsx`, `Tabs.css`, `tabs-logic.ts` | Tabs with a `value` model, `defaultValue`, a `panel` slot and APG keyboard support. `tabs-logic.ts` holds the pure helpers |
| `src/elements/asu-tabs.ts` | The `<asu-tabs>` custom element that gives the static Astro output its behaviour |
| `src/astro/Tabs.astro` | Hand-written Astro wrapper: the compiled Tabs inside `<asu-tabs>`, plus the element's script |
| `src/pages/tabs.astro` | Astro (wrapper), React island, Vue island and the bare compiled Astro output, with the same examples |
| `tests/tabs.spec.ts` | 28 Playwright checks for Tabs |

The spike is its own project, with its own lockfile, so the main app's Astro 7.3 / TypeScript 6 setup is untouched. The root `tsconfig.json` excludes `spikes/`.

```bash
cd spikes/unframework && pnpm install --ignore-workspace
```

```bash
pnpm exec unframework check
```

```bash
pnpm exec playwright test --trace off
```

The Playwright config builds the app and starts `astro preview --ignore-lock`. Without that flag, Astro 7 moves the preview server into the background when it detects an agent, and Playwright sees it exit.

Versions: `@uxfront/unframework` 0.7.2, `@unframework.dev/unplugin` 0.4.4, Astro 7.4.13, React 19.3, Vue 3.5.47, TypeScript 7.0.2.

## Results

### What works

- **One source, three targets.** `unframework check` and `build` pass. `tsc -p tsconfig.uf.json` passes on TypeScript 7.0.2 *and* 6.0.3.
- **Identical accessibility.** The accessibility tree of the Checkbox form is string-for-string identical across Astro, React and both Vue islands. That covers the label association (`for`/`id` from `useId`), the description and error in `aria-describedby`, `aria-invalid`, `role="switch"`, `disabled`, `required` and the initial checked state.
- **Native behaviour kept.** Label clicks, Space to toggle, a visible focus ring, and `FormData` submission all work in every target. The Astro output ships no script and still toggles and resets natively.
- **Unique ids across islands.** No duplicate ids on a page with Astro, React and two Vue islands: Astro's renderers give each island its own id prefix.
- **Scoping without CSS Modules.** Each target loads the same scoped sheet (`[data-uf-<hash>]` selectors). `@layer asu` survives compilation, and unlayered consumer CSS overrides it.
- **Root passthrough is complete.** Stack passes through `class`/`className`, `style`, `ref` (React gets `ComponentPropsWithRef`-style types), `data-*` and `aria-*`.
- **Small output.** Both components, their React helpers and the example code come to about 1.6 KB gzipped per island; the rest is each framework's own runtime.
- **Helpful diagnostics.** Each error names the cause, the affected targets and a fix (UF2003, UF2007, UF3002, UF1002 below).
- **License.** MIT, per the npm metadata of `@uxfront/unframework` and `@unframework.dev/unplugin`. This settles the open question in the audit.

### What doesn't (pinned as `KNOWN GAP` tests)

1. **Attributes only fall through to the root.** There's `defineOptions({ inheritAttrs: false })` but no `useAttrs`, so a component can't forward undeclared attributes to an inner element. A consumer's `aria-describedby`, `autocomplete`, `form` or `data-*` on `Checkbox` lands on the wrapper `<div>`, not the `<input>`. Every field component (Input, Textarea, Select, Checkbox, RadioGroup) would have to declare each input attribute it supports.
2. **No uncontrolled initial value in React.** A `defineModel("checked")` compiles to `checked` + `onCheckedChange` in React, with local state seeded from the model's static default. Passing `checked` without a handler locks the box in React, while Astro and Vue render it checked and let it toggle. There's no `defaultChecked`.
3. **Native form reset desyncs a bound model.** After `<button type="reset">`, the input shows its default while React and Vue state keep the old value. The Astro output is fine because it has no state. This is fixable in the source with `onMounted` and a `reset` listener on `input.form`; not attempted here.

### Smaller findings

- **`as` is a banned prop name** (UF2003, an Angular keyword), even when Angular isn't a target. The audit's `as` prop becomes `element` (or similar) across the library.
- **No `checked` attribute on `<input>`** (UF1002). Form state must be bound with `v-model`, which is why Checkbox has a model.
- **Event naming.** A component event named `change` becomes React's `onChange(checked: boolean)`, which shadows the familiar DOM-shaped `onChange`. The model already gives `onCheckedChange` / `@update:checked`, so prefer models and skip duplicate `change` events.
- **Astro integration vs CLI output.** In one Astro app, `@unframework.dev/unplugin/astro` claims every `*.uf.tsx.css` module id, which breaks the CLI-generated React and Vue files' own stylesheet imports ("The project has no file `generated/react/Stack/Stack.uf.tsx`"). Use one approach per app: the integration in apps that compile sources, CLI or `--package` output in apps that consume the library. This spike uses the CLI output for all three targets; `--package` wasn't tried.
- **Toolchain.**
  - `@unframework.dev/unplugin` pins exact peers (Astro 7.4.13, Vite 8.3.8); the main app is on Astro 7.3.2.
  - `astro check` refuses TypeScript 7 ("does not currently support TypeScript 7.0"), while Unframework is tested on 7. Since its compiler doesn't need `tsc` and TypeScript 6 type-checks these sources, the main app can stay on TypeScript 6.
- **Release pace.** 0.7.2 was published on the day of the spike; the docs' changelog still ended at 0.5.0. Pin exact versions.

## Recommendation

Adopt Unframework for the static and native-control components, with these decisions made up front:

- **Field components:** declare an explicit, shared list of forwarded input attributes (`name`, `value`, `required`, `disabled`, `autocomplete`, `form`, `aria-describedby`, `aria-labelledby`, `autofocus`), or raise the missing `useAttrs` upstream.
- **Form state:** add an explicit `defaultChecked` / `defaultValue` prop alongside each model, and handle `reset` in `onMounted`.
- **Naming:** use `element` instead of `as`, and models rather than `change` events.
- **Consumption:** ship the library with `unframework build --package`, and have consumer apps import the package. Don't mix the Astro integration with prebuilt output.

Next spike candidate: `--package` output consumed from a separate app. The Tabs spike with a custom element is below.

## Tabs: Astro behaviour from a custom element

Run on 2026-12-08. Question: Unframework's Astro target is static (no state, listeners or scripts), so can a small custom element give it the same behaviour React and Vue get from their runtimes, from the same compiled markup?

**Answer:** yes. A hand-written `<asu-tabs>` element (about 0.9 KB gzipped, inlined by Astro) turns the static output into working tabs. Across four examples, the Astro, React and Vue versions produce string-identical accessibility trees, and the same keyboard and mouse tests pass on all three. The cost is that the behaviour is written twice, and the element depends on a markup contract the compiler doesn't enforce.

### How it fits together

- **The `.uf.tsx` source owns the markup and the React/Vue behaviour.** It renders `.tabs` > `[role=tablist]` > `[role=tab]`, then `[role=tabpanel]`. Selection lives in ARIA (`aria-selected`, roving `tabindex`) and a `data-state="active|inactive"` on each panel. The source also sets `data-enhanced` on the root once a script runs (`onMounted`).
- **The scoped CSS styles that state, not the element.** Inactive panels are hidden only under `.tabs[data-enhanced]`, and the active tab is styled by `[aria-selected="true"]`. So the element never needs the `data-uf-<hash>` scope attribute, and a framework and the element look the same.
- **`<asu-tabs>` writes the same attributes in Astro.** On connect it sets `data-enhanced`, wires click and keydown (delegated, removed with an `AbortController` on disconnect), and keeps the server-rendered selection. It has a `value` property and fires a bubbling `asu-tabs-change` event.
- **The pure logic is shared.** `resolveTab` and `nextTabIndex` live in `tabs-logic.ts`. The compiler copies that module next to each output, and the element imports the same file. So the keyboard model and the "first enabled tab" fallback exist once.
- **The Astro wrapper is tiny.** `src/astro/Tabs.astro` renders `<asu-tabs><GeneratedTabs {...Astro.props} /></asu-tabs>` with `display: contents`, and its `<script>` imports the element. React and Vue never render `<asu-tabs>`, so the element can't fight their state. It also skips a root that already has `data-enhanced`.

### What works

- **Identical accessibility.** Basic, `defaultValue`, controlled and slot examples give string-identical accessibility trees in Astro (with the element), React and Vue.
- **Same behaviour.** Click selection; disabled tabs can't be selected and are skipped by the arrow keys; ArrowLeft/ArrowRight wrap; Home/End; focus follows selection with roving `tabindex`; Tab moves into the active panel; the focus ring shows. These are the same tests in every target.
- **Progressive enhancement.** Without JavaScript, and in the bare compiled output without the element, every panel stays visible and readable. Once enhanced, one panel shows.
- **Uncontrolled and controlled both work.** `defaultValue` beside the `value` model gives an uncontrolled start in every target, including React. That's the fix the Checkbox section recommends for its gap 2. React gets `value`/`onValueChange`, Vue gets `v-model:value`, and Astro takes `value` as the initial selection and reports changes with `asu-tabs-change`.
- **Scoped slots map to each framework's idiom.** One `panel` slot becomes a `panel` render prop in Astro, `renderPanel` in React and `#panel` in Vue.
- **Element lifecycle.** Moving the element in the DOM reconnects it without doubling its listeners. Setting `value` updates the selection without firing the change event, and a disabled id falls back to the first enabled tab.
- **Consumer CSS can't break hiding.** The rule that hides inactive panels sits outside `@layer asu`, so an unlayered consumer `.panel { display: block }` doesn't reveal them.

### What it costs

1. **The behaviour is written twice.** The event wiring and the state changes exist once in the `.uf.tsx` source (React/Vue) and once in the element (Astro), about 100 lines. Shared pure helpers keep the logic in one place; the duplication is in applying it.
2. **The markup contract is implicit.** The element relies on the root's `tabs` class, the roles, `data-value`, `data-state` and `data-enhanced`. The compiler doesn't know about it, so renaming one in the source would silently break Astro. Running the same tests against every target is what catches it; any interactive component built this way needs that.
3. **`hidden` can't be bound** (UF1002: Vue's server and Svelte render a false `hidden` as `"false"`). Panels are hidden by CSS on `data-state` instead. That removes them from the accessibility tree too, but it depends on the component's stylesheet loading. Without CSS every panel shows, which is an acceptable fallback.
4. **Astro "controlled" means imperative.** Astro renders once, so `value` is the initial selection. After that, a consumer listens for `asu-tabs-change` and sets the element's `value` property.
5. **One hand-written wrapper per interactive component.** It's small, but it isn't generated, and the package has to ship it and the element beside the compiled `.astro` file.

### Compiler constraints met on the way

- **List items need a `key`** (UF3013).
- **A list item's handler must be one call to a local function** (UF3029, because Angular writes it as a template statement): `onClick={() => select(item.id)}`, not an inline block.
- **A literal is written as a string:** `tabindex="0"`, not `tabindex={0}` (UF3004).
- **A slot is only rendered, tested or forwarded:** `{slots.panel?.({ item }) ?? item.content}` (UF3041). Its type is `JSX.Element`, so `tsc` accepts it as a child.
- **The helper module name.** As `tabs.logic.ts`, the import was reported as UF1002 ("Importing modules is not supported yet"); as `tabs-logic.ts` it compiles. Keep helper modules to a single extension.
- **The Astro output is still reported as UF4001** (info): its listeners, template ref and `onMounted` never run. That is the gap the element fills.

### Not covered

- **Wrapping framework output in `<asu-tabs>`.** The `data-enhanced` guard depends on React or Vue mounting before the element connects, which isn't guaranteed; it's documented as unsupported and not tested.
- **Vertical orientation and manual activation.**
- **Pre-JS roles.** The roles are still present before JavaScript runs, while every panel is visible: the audit's open point for Tabs is unchanged.

### Recommendation

Use this pattern for interactive components that need behaviour in Astro: compiled markup and framework behaviour from the `.uf.tsx` source; a small custom element for Astro; and a thin hand-written Astro wrapper. Make three things rules:

- **State lives in ARIA and `data-*` attributes**, which the scoped CSS styles, so the element never touches styling or the scope hash.
- **Pure logic goes in a shared `.ts` module** that both the source and the element import.
- **Every interactive component runs one test suite against every target**, since that's the only check on the markup contract.

Before Dialog or Menu, check whether a native platform feature already covers the Astro side (`<dialog>`, `popover`, `<details name>`). Where it does, no element is needed.
