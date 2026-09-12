---

name: creating-semantic-ui-components
description: Use when creating or extending components in an Astro/React component library built on Semantic UI CSS, especially when a component needs matching Astro, React, variant, and component-scoped stylesheet files.

---
# Creating Semantic UI Components

## Overview

Use this skill when implementing components in the `astro-semantic-ui` component library.

Each component must expose a consistent API across Astro and React while using Semantic UI's existing CSS and class vocabulary as the styling foundation.

Every component normally consists of four files:

```text
src/components/<Component>/
├── <Component>.astro
├── <Component>.tsx
├── <component>.variants.ts
└── <component>.css
```

Example:

```text
src/components/Card/
├── Card.astro
├── Card.tsx
├── card.variants.ts
└── card.css
```

The four files must work together rather than implementing independent versions of the component.

---

# Core Architecture

The component dependency flow should be:

```text
Component.astro ─┐
                 ├── component.variants.ts
Component.tsx  ──┘
        │
        ├── ../../styles/semantic.css
        └── ./component.css
                  │
                  └── semantic-ui-css/components/<semantic-component>.css
```

Responsibilities:

| File                    | Responsibility                                             |
| ----------------------- | ---------------------------------------------------------- |
| `Component.astro`       | Native Astro implementation                                |
| `Component.tsx`         | Equivalent React implementation                            |
| `component.variants.ts` | Shared types and Semantic UI class generation              |
| `component.css`         | Semantic component CSS import plus ASU-specific extensions |

Astro and React implementations should expose equivalent functionality wherever their frameworks allow it.

---

# Global Project Assumptions

The project provides:

```text
src/
├── lib/
│   ├── cn.ts
│   └── utils.ts
└── styles/
    ├── reset.css
    ├── semantic.css
    ├── site.css
    ├── utilities.css
    └── variables.css
```

The `cn()` helper is:

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Use this helper for all generated component class lists.

Do not build custom string concatenation utilities.

---

# Rule 1: Use Semantic UI's Native Component CSS

Every component stylesheet should import only the Semantic UI CSS required by that component.

Example:

```css
@import "semantic-ui-css/components/button.css";
```

For a Card:

```css
@import "semantic-ui-css/components/card.css";
```

For a Navbar based on Semantic's Menu:

```css
@import "semantic-ui-css/components/menu.css";
```

Do not import the complete Semantic UI bundle inside individual components:

```css
/* BAD */
@import "semantic-ui-css/semantic.css";
```

Component-level imports are intentional so consumers do not receive Accordion, Modal, Dropdown, Menu, Card, Button, and every other Semantic component when they only import one component.

---

# Rule 2: Import the Shared Foundation

Both framework implementations should import:

```ts
import '../../styles/semantic.css';
import './component.css';
```

For example:

```ts
import '../../styles/semantic.css';
import './card.css';
```

`semantic.css` contains shared foundations such as:

```text
variables.css
reset.css
site.css
utilities.css
```

It must not import every Semantic UI component.

---

# Rule 3: Prefer Native Semantic UI Classes

Before creating custom classes, determine whether Semantic UI already supports the feature.

For example, Button should use:

```text
ui button
primary
secondary
basic
negative
small
large
fluid
loading
disabled
icon
```

Card should use:

```text
ui card
raised
fluid
centered
link
blue
red
teal
...
```

Navbar/Menu should use:

```text
ui menu
secondary
pointing
tabular
text
inverted
borderless
fixed
stackable
...
```

Do not recreate functionality with custom CSS when Semantic UI already provides the variation.

---

# Rule 4: Namespace Custom Variants

When the library adds functionality that Semantic UI does not provide, prefix custom classes with:

```text
asu-
```

For component variants, prefer:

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

Component structural classes may use:

```text
asu-navbar
asu-navbar__brand
asu-navbar__start
```

Never introduce generic custom classes such as:

```text
ghost
outline
wrapper
container
root
```

when they could collide with consumer styles or Semantic UI.

---

# Rule 5: Keep Variant Logic Shared

The `.astro` and `.tsx` implementations must not independently construct Semantic class strings.

Put class generation in:

```text
component.variants.ts
```

Example:

```ts
import { cn } from '@/lib/cn';

export type CardVariant =
  | 'default'
  | 'raised'
  | 'outline'
  | 'flat';

export interface CardVariantOptions {
  variant?: CardVariant;
  fluid?: boolean;
  centered?: boolean;
  linked?: boolean;
  className?: string;
}

const variantClasses: Record<CardVariant, string> = {
  default: '',
  raised: 'raised',
  outline: 'asu-card--outline',
  flat: 'asu-card--flat',
};

export function cardVariants({
  variant = 'default',
  fluid = false,
  centered = false,
  linked = false,
  className,
}: CardVariantOptions = {}): string {
  return cn(
    'ui',
    'card',
    variantClasses[variant],
    fluid && 'fluid',
    centered && 'centered',
    linked && 'link',
    className,
  );
}
```

Both framework components then call:

```ts
const classes = cardVariants({
  variant,
  fluid,
  centered,
  linked,
  className,
});
```

---

# Rule 6: Preserve Astro and React API Parity

The Astro and React components should expose substantially the same API.

For example:

```astro
<Card
  variant="raised"
  color="blue"
  fluid
/>
```

should correspond naturally to:

```tsx
<Card
  variant="raised"
  color="blue"
  fluid
/>
```

Shared types should live in the variants file whenever practical:

```ts
export type CardVariant = ...
export type CardColor = ...
```

Then both implementations import them:

```ts
import {
  cardVariants,
  type CardColor,
  type CardVariant,
} from './card.variants';
```

Do not duplicate union types in `.astro` and `.tsx`.

---

# Rule 7: Use Astro Slots and Equivalent React Props

When a component has structural regions, provide idiomatic APIs for each framework.

Astro should prefer named slots:

```astro
<slot name="image" />
<slot name="header" />
<slot name="meta" />
<slot />
<slot name="extra" />
```

React should expose equivalent `ReactNode` props:

```ts
interface CardProps {
  image?: ReactNode;
  header?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  extra?: ReactNode;
}
```

The generated DOM structure should be equivalent.

Example:

```html
<div class="ui card">
  <div class="image">...</div>

  <div class="content">
    <div class="header">...</div>
    <div class="meta">...</div>
    <div class="description">...</div>
  </div>

  <div class="extra content">...</div>
</div>
```

Semantic UI often depends on specific DOM structure and direct-child selectors. Preserve the structure expected by its CSS.

---

# Rule 8: Preserve Native HTML Attributes

Astro components should extend appropriate Astro HTML attribute types:

```ts
import type { HTMLAttributes } from 'astro/types';

interface Props extends HTMLAttributes<'button'> {
  // custom props
}
```

React components should extend or compose native React types:

```ts
import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
} from 'react';
```

Pass remaining attributes through:

```astro
<Component
  {...attrs}
  class={classes}
/>
```

and:

```tsx
<Component
  {...props}
  className={classes}
/>
```

Users must be able to provide attributes such as:

```text
id
data-*
aria-*
title
role
onClick
style
```

where appropriate.

---

# Rule 9: Handle Polymorphism Intentionally

If a component can become a link, implement that semantically.

For example, Button:

```astro
<Button href="/docs">
  Documentation
</Button>
```

should render:

```html
<a class="ui primary button" href="/docs">
  Documentation
</a>
```

not:

```html
<button onclick="location.href='...'">
```

Likewise, a linked Card should render an anchor if the entire card is interactive.

When handling external URLs, use the project's utility:

```ts
import { isExternalUrl } from '@/lib/utils';
```

and default external links to:

```text
target="_blank"
rel="noopener noreferrer"
```

unless explicitly overridden.

Do not add link behavior to components that have no reasonable link semantics.

---

# Rule 10: Accessibility Is Part of the Component

Use semantic HTML first.

Examples:

```html
<button>
<nav>
<article>
<a>
```

rather than generic `<div>` elements with unnecessary ARIA roles.

Handle component states appropriately.

Loading buttons should expose:

```html
aria-busy="true"
```

Disabled linked controls should use:

```html
aria-disabled="true"
tabindex="-1"
```

Navigation components should have an accessible label:

```html
<nav aria-label="Primary navigation">
```

Interactive components must provide visible keyboard focus through the shared ASU focus tokens.

---

# Rule 11: CSS Uses Project Design Tokens

Custom component CSS should use the variables defined in:

```text
src/styles/variables.css
```

Prefer:

```css
background: var(--asu-color-surface);
color: var(--asu-color-text);
border-color: var(--asu-color-border);

transition:
  background-color var(--asu-transition-fast);
```

Do not scatter arbitrary project colors throughout individual components:

```css
/* Avoid */
color: #1b1c1d;
background: #2185d0;
```

unless reproducing behavior that cannot reasonably use an existing token.

Add a new shared token if the value is part of the broader design system.

---

# Rule 12: Do Not Import the Package From Itself

Inside `astro-semantic-ui`, never do this:

```ts
import "astro-semantic-ui/styles.css";
import { Button } from "astro-semantic-ui";
```

A component should import its local dependencies directly:

```ts
import '../../styles/semantic.css';
import './button.css';
```

Self-imports create unnecessary package-resolution and circular dependency risks.

---

# CSS File Structure

Keep component CSS organized into clearly labeled sections.

Example:

```css
@import "semantic-ui-css/components/card.css";

/* -------------------------------------------------------------------------- */
/* Base                                                                       */
/* -------------------------------------------------------------------------- */

.ui.card {
  /* ... */
}


/* -------------------------------------------------------------------------- */
/* Content                                                                    */
/* -------------------------------------------------------------------------- */

.ui.card > .content {
  /* ... */
}


/* -------------------------------------------------------------------------- */
/* Outline                                                                    */
/* -------------------------------------------------------------------------- */

.ui.card.asu-card--outline {
  /* ... */
}


/* -------------------------------------------------------------------------- */
/* Focus                                                                      */
/* -------------------------------------------------------------------------- */

a.ui.card:focus-visible {
  /* ... */
}


/* -------------------------------------------------------------------------- */
/* Reduced motion                                                             */
/* -------------------------------------------------------------------------- */

@media (prefers-reduced-motion: reduce) {
  /* ... */
}
```

Only override Semantic UI rules when necessary.

Do not copy the entire upstream Semantic stylesheet into the local file.

---

# Creating a New Component

When asked to build a component, first identify the closest Semantic UI primitive.

Examples:

| Library Component | Semantic UI CSS    |
| ----------------- | ------------------ |
| Button            | `button.css`       |
| Card              | `card.css`         |
| Navbar            | `menu.css`         |
| Input             | `input.css`        |
| Form              | `form.css`         |
| Modal             | `modal.css`        |
| Table             | `table.css`        |
| Message/Alert     | `message.css`      |
| Badge/Label       | `label.css`        |
| Breadcrumb        | `breadcrumb.css`   |
| Pagination        | usually `menu.css` |
| Loader            | `loader.css`       |
| Divider           | `divider.css`      |
| Segment           | `segment.css`      |

Then inspect Semantic UI's available native variations and DOM structure before designing the public API.

Prefer exposing a clean modern API while translating it into Semantic UI's native vocabulary internally.

---

# Required Four-File Workflow

For every new component:

## 1. Create `<Component>.variants.ts`

Define:

* public variation types
* optional color/size types
* variation option interface
* mappings to native Semantic classes
* mappings to ASU custom classes
* one shared class-generation function

Example naming:

```ts
buttonVariants()
cardVariants()
navbarVariants()
```

---

## 2. Create `<component>.css`

Import the smallest applicable Semantic stylesheet:

```css
@import "semantic-ui-css/components/<component>.css";
```

Then add only:

* design-token overrides
* custom ASU variations
* accessibility/focus enhancements
* linked/interactive behavior if applicable
* reduced-motion behavior where applicable

---

## 3. Create `<Component>.astro`

The Astro implementation must:

* use Astro native HTML types
* import shared variant types
* import `semantic.css`
* import component CSS
* use `class` rather than `className`
* use slots idiomatically
* pass through native attributes
* use semantic HTML
* use the shared variants function

---

## 4. Create `<Component>.tsx`

The React implementation must:

* expose equivalent functionality
* reuse variant types
* reuse the exact same variants function
* import the same CSS
* use `className`
* use `ReactNode` props where Astro uses named slots
* forward valid native HTML attributes
* produce equivalent DOM structure

---

# Validation Checklist

Before considering a component complete, verify all of the following:

* [ ] All four files exist.
* [ ] Astro and React APIs are substantially equivalent.
* [ ] Both implementations use the same variant function.
* [ ] Variant types are not unnecessarily duplicated.
* [ ] Component CSS imports only the required Semantic UI component CSS.
* [ ] Full `semantic-ui-css/semantic.css` is not imported.
* [ ] Component source does not import `astro-semantic-ui` from itself.
* [ ] Native Semantic variations are used before custom ones are invented.
* [ ] Custom classes use the `asu-` namespace.
* [ ] Semantic UI's expected DOM hierarchy is preserved.
* [ ] Native HTML attributes pass through.
* [ ] Appropriate semantic HTML elements are used.
* [ ] Interactive states work with keyboard navigation.
* [ ] Focus-visible styling exists where necessary.
* [ ] Custom CSS uses `--asu-*` design tokens.
* [ ] Component behavior works without Semantic UI JavaScript.
* [ ] Reduced-motion preferences are respected where animation/motion exists.
* [ ] Arbitrary Tailwind classes supplied through `class`/`className` remain compatible with `cn()`.

---

# Guiding Principle

`astro-semantic-ui` is not a wrapper around old Semantic UI JavaScript.

It is a modern Astro/React component system that uses Semantic UI's CSS language and visual foundation.

The implementation should therefore follow this hierarchy:

```text
Modern typed component API
        ↓
Shared framework-independent variant logic
        ↓
Semantic UI native class vocabulary
        ↓
Semantic UI component CSS
        ↓
ASU design-token overrides and extensions
```

Preserve Semantic UI where it already solves the problem. Modernize the component API, accessibility, TypeScript integration, framework ergonomics, and extensibility around it.
