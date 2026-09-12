# Label

variant?: default/basic; color?: LabelColor; size?: sm/md/lg; circular, pointing?: boolean; href?: string; target?: string; rel?: string.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Use span.ui.label or anchor; default content and detail region span.detail. Keep Label a badge-like Semantic label, never an HTML form label.

## Astro

```astro
---
import Label from './src/components/Label/Label.astro';
---
<Label color="teal">New</Label>
```

## React

```tsx
import Label from './src/components/Label/Label';

export default function Example() {
  return (<Label color="teal">New</Label>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/label` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check anchor semantics, detail region, native size/color classes, and external-link defaults/overrides.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.

Structured content uses the `detail` named slot in Astro and the same-named ReactNode prop in React. Both omit that region when absent.
