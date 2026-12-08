# Unframework spike: Stack and Checkbox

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

Next spike candidates: `--package` output consumed from a separate app, and one interactive component (Tabs) with its Astro behaviour supplied by a custom element.
