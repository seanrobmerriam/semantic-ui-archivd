# Loader

size?: sm/md/lg; active?: boolean (default true); inline?: boolean (default true); centered, inverted?: boolean; label?: string (default Loading).

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Use div.ui.loader with active/inline/centered/text classes where appropriate; label is visible for text loader or visually hidden otherwise; active role=status, inactive hidden.

## Astro

```astro
---
import Loader from './src/components/Loader/Loader.astro';
---
<Loader label="Loading results" />
```

## React

```tsx
import Loader from './src/components/Loader/Loader';

export default function Example() {
  return (<Loader label="Loading results" />);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/loader` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check accessible label, inactive removal from accessibility tree, upstream animation, and static reduced-motion indicator.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.

Labels are visible using Semantic’s `text` loader variation. Inactive loaders are hidden; reduced motion preserves a static indicator.
