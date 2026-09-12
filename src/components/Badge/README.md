# Badge

variant?: default/basic; color?: BadgeColor; size?: sm/md/lg; circular?: boolean.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Use span.ui.label for compact status/count, default slot/children. Reuse Label styling and shared mapping through an explicit badgeVariants adapter; retain four Badge files and no link API.

## Astro

```astro
---
import Badge from './src/components/Badge/Badge.astro';
---
<Badge circular>0</Badge>
```

## React

```tsx
import Badge from './src/components/Badge/Badge';

export default function Example() {
  return (<Badge circular>0</Badge>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/badge` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check zero counts remain visible, circular count styling, and no automatic live announcements or misleading form-label semantics.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.
