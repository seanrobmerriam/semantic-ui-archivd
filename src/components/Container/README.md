# Container

fluid?: boolean; text?: boolean; textAlign?: left/center/right/justified.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Render div.ui.container with optional text/fluid and native aligned/justified classes; default slot/children only.

## Astro

```astro
---
import Container from './src/components/Container/Container.astro';
---
<Container text>Readable content</Container>
```

## React

```tsx
import Container from './src/components/Container/Container';

export default function Example() {
  return (<Container text>Readable content</Container>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/container` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check centered container widths on desktop, fluid sizing, text width, and class/native attribute passthrough.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.
