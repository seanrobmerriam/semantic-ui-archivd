# Segment

variant?: default/raised/stacked/piled; basic, padded, compact, inverted, loading?: boolean; color?: SegmentColor.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Render section.ui.segment; native attributes permit labelled sections. Render default content only; loading adds aria-busy.

## Astro

```astro
---
import Segment from './src/components/Segment/Segment.astro';
---
<Segment variant="raised">Summary</Segment>
```

## React

```tsx
import Segment from './src/components/Segment/Segment';

export default function Example() {
  return (<Segment variant="raised">Summary</Segment>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/segment` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check every variant against installed CSS, loading busy semantics, content preservation, and reduced-motion treatment for loading.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.
