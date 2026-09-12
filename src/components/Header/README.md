# Header

level?: 1/2/3/4/5/6 (default 2); size?: sm/md/lg; dividing, block, inverted?: boolean; color?: HeaderColor.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Render selected native heading.ui.header. Optional subheader slot/prop renders span.sub.header within heading; keep content phrasing-compatible. A span preserves valid heading content and uses the same Semantic subheader selectors.

## Astro

```astro
---
import Header from './src/components/Header/Header.astro';
---
<Header level={2} dividing>Account</Header>
```

## React

```tsx
import Header from './src/components/Header/Header';

export default function Example() {
  return (<Header level={2} dividing>Account</Header>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/header` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check actual heading levels, subheader structure, default h2, and consumer accessible-name/native attributes.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.

Structured content uses the `subheader` named slot in Astro and the same-named ReactNode prop in React. Both omit that region when absent.
