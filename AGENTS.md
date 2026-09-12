# AGENTS.md

## Project Overview

`astro-semantic-ui` is a modern Astro/React component library built on top of Semantic UI's CSS vocabulary and visual system.

The project does **not** wrap Semantic UI's legacy JavaScript implementation.

Instead, components are implemented natively in Astro and React while reusing:

* Semantic UI CSS
* Semantic UI class names
* Semantic UI component structure
* Semantic UI visual conventions

The library adds:

* TypeScript-first APIs
* Astro-native components
* React equivalents
* accessibility improvements
* shared design tokens
* framework-independent variant logic
* modern component ergonomics
* tree-shakable component-level CSS imports

---

# Core Principle

The implementation hierarchy is:

```text
Modern typed component API
        ↓
Shared variant logic
        ↓
Semantic UI class vocabulary
        ↓
Semantic UI component CSS
        ↓
ASU-specific design tokens and extensions
```

Prefer Semantic UI's existing behavior before implementing custom behavior.

Do not recreate Semantic UI unnecessarily.

---

# Required Component Structure

Each component normally contains four files:

```text
src/components/<Component>/
├── <Component>.astro
├── <Component>.tsx
├── <component>.variants.ts
└── <component>.css
```

Example:

```text
src/components/Button/
├── Button.astro
├── Button.tsx
├── button.variants.ts
└── button.css
```

Agents creating a component must create all four files unless there is a clear technical reason one is unnecessary.

When creating or modifying components, follow the `creating-semantic-ui-components` skill.

---

# Project Structure

Use this organization:

```text
src/
├── components/
│   ├── Button/
│   ├── Card/
│   ├── Navbar/
│   └── ...
│
├── lib/
│   ├── cn.ts
│   └── utils.ts
│
├── styles/
│   ├── reset.css
│   ├── semantic.css
│   ├── site.css
│   ├── utilities.css
│   └── variables.css
│
└── ...
```

Do not place component-specific CSS inside `src/styles/`.

Do not place global design-system rules inside individual component stylesheets.

---

# Shared `cn()` Utility

Use the existing `cn()` helper:

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Import it with:

```ts
import { cn } from '@/lib/cn';
```

Use `cn()` for all nontrivial class composition.

Do not add another class-merging helper.

Do not manually concatenate long conditional class strings.

---

# CSS Architecture

Global styles live in:

```text
src/styles/
├── reset.css
├── semantic.css
├── site.css
├── utilities.css
└── variables.css
```

`semantic.css` is the global foundation entrypoint.

Component implementations should generally import:

```ts
import '../../styles/semantic.css';
import './component.css';
```

Component CSS must import only the required Semantic UI primitive.

Example:

```css
@import "semantic-ui-css/components/button.css";
```

or:

```css
@import "semantic-ui-css/components/card.css";
```

or:

```css
@import "semantic-ui-css/components/menu.css";
```

Never import the entire Semantic UI stylesheet in a component:

```css
@import "semantic-ui-css/semantic.css";
```

That defeats component-level CSS loading.

---

# Semantic UI Dependency Rules

Use:

```text
semantic-ui-css
```

Do not depend on:

```text
semantic-ui
```

unless a task explicitly requires Semantic UI's old LESS/Gulp build system.

Do not use Semantic UI JavaScript.

Do not use jQuery.

Do not rely on Semantic UI's historical runtime behavior.

Interactive functionality should be implemented natively in Astro/JavaScript/React as appropriate.

---

# Self-Import Rule

Inside this repository, never import the package from itself.

Do not write:

```ts
import { Button } from 'astro-semantic-ui';
import 'astro-semantic-ui/styles.css';
```

inside source components.

Instead, use direct local imports:

```ts
import '../../styles/semantic.css';
import './button.css';
```

Self-imports can introduce:

* circular dependencies
* package-resolution ambiguity
* build inconsistencies
* development/runtime differences

---

# Variant Files

Use `<component>.variants.ts` as the shared source of truth for:

* component variant types
* component size types
* color types
* class mappings
* state classes
* shared class-generation logic

Example:

```ts
export type CardVariant =
  | 'default'
  | 'raised'
  | 'outline'
  | 'flat';
```

Variant functions should follow this pattern:

```ts
export function cardVariants({
  variant = 'default',
  fluid = false,
  className,
}: CardVariantOptions = {}): string {
  return cn(
    'ui',
    'card',
    variantClasses[variant],
    fluid && 'fluid',
    className,
  );
}
```

Astro and React implementations must both consume the same variant function.

Do not duplicate class mapping logic between `.astro` and `.tsx`.

---

# Native Semantic Classes First

Before creating an ASU-specific class, check whether Semantic UI already has a class for the behavior.

Examples include:

```text
primary
secondary
negative
basic

raised
fluid
centered
link

small
large

loading
disabled
icon

secondary
pointing
tabular
text
inverted
borderless
stackable
fixed
```

Use these directly when they match the intended behavior.

---

# Custom Class Naming

All project-specific component classes must be namespaced with:

```text
asu-
```

Preferred variation pattern:

```text
asu-<component>--<variant>
```

Examples:

```text
asu-button--ghost
asu-button--link
asu-card--outline
asu-card--flat
```

Preferred structural pattern:

```text
asu-navbar
asu-navbar__brand
asu-navbar__start
```

Avoid generic custom class names such as:

```text
wrapper
root
inner
container
ghost
outline
header
```

unless they are specifically part of Semantic UI's expected DOM structure.

---

# Astro Component Rules

Astro components must:

* use TypeScript frontmatter
* use Astro native HTML attribute types
* import shared variant types
* import the shared variant function
* import global foundation CSS
* import component CSS
* pass through valid native attributes
* use semantic HTML
* use named slots for meaningful regions
* use `class`, not `className`

Example:

```astro
---
import type { HTMLAttributes } from 'astro/types';

interface Props extends HTMLAttributes<'button'> {
  // custom props
}
---
```

Preserve arbitrary attributes through:

```astro
<Component
  {...attrs}
  class={classes}
/>
```

Do not unnecessarily wrap content in additional elements.

---

# React Component Rules

React components must:

* expose functionality equivalent to the Astro version
* reuse variant types
* reuse the same variant function
* preserve native DOM attributes
* use semantic HTML
* use `ReactNode` props for structured content
* use `className`
* import the same component CSS

Use React's native attribute types:

```ts
import type {
  HTMLAttributes,
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
} from 'react';
```

Do not implement a different design API for React unless framework limitations require it.

---

# Astro / React API Parity

Given:

```astro
<Card
  variant="raised"
  color="blue"
  fluid
/>
```

the equivalent React usage should be:

```tsx
<Card
  variant="raised"
  color="blue"
  fluid
/>
```

Prop names, variants, states, and defaults should match wherever possible.

Framework implementation details may differ, but the conceptual API should not.

---

# Structured Content

When Semantic UI expects specific internal markup, preserve that DOM structure.

For Card, Semantic UI expects constructs such as:

```html
<div class="ui card">
  <div class="image">
    ...
  </div>

  <div class="content">
    <div class="header">
      ...
    </div>

    <div class="meta">
      ...
    </div>

    <div class="description">
      ...
    </div>
  </div>

  <div class="extra content">
    ...
  </div>
</div>
```

Astro should expose these regions through named slots.

React should expose equivalent regions using `ReactNode` props where practical.

Do not alter Semantic UI DOM structure casually. Its CSS often depends on direct-child selectors.

---

# Polymorphic Components

Use semantic HTML based on behavior.

For example, a Button with an `href` should become an anchor:

```astro
<Button href="/docs">
  Docs
</Button>
```

should render conceptually as:

```html
<a class="ui button" href="/docs">
  Docs
</a>
```

Do not simulate navigation through JavaScript on a `<button>`.

A linked Card may become an `<a>`.

Static cards should remain `<article>` or `<div>`.

Navigation should use `<nav>`.

Use semantic elements first; use ARIA only when native semantics are insufficient.

---

# External URLs

Use the existing utility:

```ts
import { isExternalUrl } from '@/lib/utils';
```

When a component automatically handles external links, default to:

```html
target="_blank"
rel="noopener noreferrer"
```

unless the caller explicitly overrides those values.

---

# Accessibility Requirements

Accessibility is part of the implementation, not a later enhancement.

Agents must account for:

* keyboard navigation
* `:focus-visible`
* loading states
* disabled states
* `aria-busy`
* `aria-disabled`
* navigation labels
* appropriate semantic HTML
* reduced-motion preferences
* link semantics
* native controls

Do not replace native controls with `<div role="...">` unless necessary.

Prefer:

```html
<button>
<a>
<nav>
article>
input>
```

over role-based emulation.

---

# Loading States

When Semantic UI natively implements a visual loading state, use its class.

Example:

```text
ui button loading
```

Do not add a custom spinner SVG unless the component design specifically requires one.

Loading controls should still expose an accessible state such as:

```html
aria-busy="true"
```

---

# Disabled Links

Anchors do not support `disabled`.

For link-like components that are disabled:

* remove or suppress navigation
* use `aria-disabled="true"`
* use `tabindex="-1"` where appropriate
* include the Semantic `disabled` class if supported

Do not pretend that:

```html
<a disabled>
```

has native disabled semantics.

---

# Design Tokens

Use shared `--asu-*` variables for project-specific styling.

Examples:

```css
var(--asu-color-primary)
var(--asu-color-primary-hover)

var(--asu-color-surface)
var(--asu-color-surface-hover)

var(--asu-color-text)
var(--asu-color-text-muted)

var(--asu-color-border)

var(--asu-radius-md)

var(--asu-shadow-sm)
var(--asu-shadow-md)

var(--asu-transition-fast)

var(--asu-focus-ring-color)
```

Do not hard-code repeated design values in component stylesheets.

If a reusable semantic value does not yet have a token, add an appropriate token to:

```text
src/styles/variables.css
```

before duplicating values throughout components.

---

# CSS Modification Rules

Component CSS should contain only:

* Semantic UI component import
* necessary ASU token overrides
* new ASU variants
* accessibility enhancements
* component-specific states
* interaction refinements
* reduced-motion handling

Do not copy Semantic UI's complete component CSS into the project and edit it wholesale.

Prefer:

```css
@import "semantic-ui-css/components/card.css";

.ui.card {
  font-family: var(--asu-font-family);
}
```

over maintaining a fork of the full upstream Card stylesheet.

---

# Utility CSS

`src/styles/utilities.css` should remain intentionally small.

This project is not intended to become a competing utility framework.

Only add utilities that have broad repeated value across multiple components or documentation examples.

Prefix project utilities with:

```text
asu-
```

Examples:

```text
asu-sr-only
asu-hidden
asu-flex
asu-stack
asu-cluster
asu-container
```

---

# Tailwind Compatibility

The project uses:

```ts
twMerge(clsx(inputs))
```

so consumer-supplied Tailwind classes may be passed through `class` or `className`.

Example:

```astro
<Button class="mt-4 px-8">
  Save
</Button>
```

Do not depend on Tailwind for core component styling.

Semantic UI CSS and ASU CSS should remain sufficient to render components correctly.

Tailwind compatibility is additive.

---

# Component Naming

Use PascalCase for framework component files:

```text
Button.astro
Button.tsx
Card.astro
Card.tsx
```

Use lowercase kebab-style or lowercase component names for supporting files:

```text
button.css
button.variants.ts
card.css
card.variants.ts
```

Directories use PascalCase:

```text
Button/
Card/
Navbar/
```

---

# Type Naming

Use consistent exported type names:

```text
ButtonVariant
ButtonSize
ButtonVariantOptions

CardVariant
CardColor
CardVariantOptions

NavbarVariant
NavbarSize
NavbarColor
NavbarPosition
NavbarVariantOptions
```

Avoid anonymous unions repeated throughout components.

---

# Default Values

Defaults should be predictable and conservative.

Examples:

```text
variant = "default"
size = "md"
position = "static"
loading = false
disabled = false
fluid = false
centered = false
```

Do not add surprising behavior through defaults.

---

# Component API Design

Prefer compact semantic APIs.

Good:

```astro
<Button
  variant="primary"
  size="lg"
  loading
/>

<Card
  variant="raised"
  color="teal"
  fluid
/>

<Navbar
  variant="secondary"
  inverted
  stackable
/>
```

Avoid exposing raw internal implementation details unless there is a strong reason.

The public API should describe intent.

The variants layer should translate that intent into Semantic UI classes.

---

# No Legacy Semantic UI JavaScript

Do not import or initialize:

```text
semantic-ui
jquery
$('.ui.dropdown').dropdown()
$('.ui.modal').modal()
```

Interactive components must be implemented using modern framework-native behavior.

For Astro, use minimal client-side JavaScript where interaction is required.

For React, use React state and event handlers.

Reuse Semantic UI's CSS classes and visual states, not its old JavaScript architecture.

---

# New Component Workflow

When creating a new component:

1. Identify the closest Semantic UI primitive.
2. Inspect its expected DOM structure.
3. Identify native Semantic UI variants.
4. Design a modern public API.
5. Define shared variant types and class mappings.
6. Implement the Astro component.
7. Implement the equivalent React component.
8. Import only the required Semantic component CSS.
9. Add ASU-specific CSS only where necessary.
10. Verify accessibility and semantic HTML.
11. Verify Astro/React API parity.
12. Verify arbitrary native attributes pass through.

If the component is covered by the `creating-semantic-ui-components` skill, follow that skill's detailed procedure.

---

# Example Semantic Primitive Mapping

Use these primitives as the default starting points:

| ASU Component | Semantic UI Primitive |
| ------------- | --------------------- |
| Button        | Button                |
| Card          | Card                  |
| Navbar        | Menu                  |
| Input         | Input                 |
| Textarea      | Form                  |
| Form          | Form                  |
| Checkbox      | Checkbox              |
| Radio         | Checkbox              |
| Select        | Dropdown / Form       |
| Modal         | Modal                 |
| Dialog        | Modal                 |
| Table         | Table                 |
| Alert         | Message               |
| Message       | Message               |
| Badge         | Label                 |
| Label         | Label                 |
| Breadcrumb    | Breadcrumb            |
| Pagination    | Menu                  |
| Loader        | Loader                |
| Divider       | Divider               |
| Segment       | Segment               |
| Container     | Container             |
| Grid          | Grid                  |
| Header        | Header                |
| Icon          | Icon                  |
| List          | List                  |
| Statistic     | Statistic             |
| Progress      | Progress              |
| Accordion     | Accordion             |
| Tabs          | Menu + Segment        |

Do not follow this mapping blindly if a different Semantic primitive produces cleaner semantics.

---

# Testing Expectations

When modifying a component, verify at minimum:

* TypeScript compiles.
* Astro builds.
* React/TSX compiles where applicable.
* Imports resolve.
* Semantic UI CSS loads correctly.
* No full Semantic CSS bundle is accidentally imported.
* Native HTML attributes still work.
* Variant class output is correct.
* Astro and React versions render equivalent structure.
* Keyboard focus is visible.
* disabled/loading states behave appropriately.
* external links receive appropriate attributes.
* reduced-motion preferences are respected where relevant.

If automated tests exist for the component, run the relevant tests.

Do not claim a component is complete without verifying the relevant build/typecheck/tests.

---

# Code Quality

Prefer:

* clear explicit types
* small helpers
* shared logic
* native platform behavior
* minimal wrappers
* readable CSS selectors
* consistent naming
* predictable defaults

Avoid:

* abstraction for its own sake
* duplicated variant mappings
* component-local hacks for global design problems
* large dependency additions
* framework-specific APIs that unnecessarily diverge
* deeply nested DOM structures
* inline styles for reusable behavior
* excessive `!important`

`!important` may be used narrowly when overriding Semantic UI rules that already rely on high specificity or `!important`, but it should not be the default strategy.

---

# Scope Discipline

When asked to create one component, do not refactor unrelated components unless required.

If a new shared abstraction would materially improve several existing components, keep the initial implementation local unless the task explicitly includes broader refactoring.

Do not alter public APIs of existing components without a clear requirement.

---

# Agent Completion Checklist

Before finishing component work, confirm:

* [ ] Correct component directory exists.
* [ ] `.astro` implementation exists.
* [ ] `.tsx` implementation exists.
* [ ] `.variants.ts` exists where useful.
* [ ] component `.css` exists.
* [ ] shared `cn()` is used.
* [ ] Semantic native classes are preferred.
* [ ] custom classes use `asu-`.
* [ ] only required Semantic component CSS is imported.
* [ ] `semantic.css` foundation is imported.
* [ ] no package self-import exists.
* [ ] Astro and React APIs align.
* [ ] native HTML attributes pass through.
* [ ] DOM structure matches Semantic CSS expectations.
* [ ] accessibility states are handled.
* [ ] design tokens are used for custom styling.
* [ ] full Semantic UI CSS is not accidentally bundled.
* [ ] relevant typecheck/build/tests pass.

---

# Final Rule

Treat Semantic UI as the project's CSS and visual vocabulary, not as its runtime architecture.

Every component should feel like a modern Astro/React component while remaining visually and structurally compatible with Semantic UI.


## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
