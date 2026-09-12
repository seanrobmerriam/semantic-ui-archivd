# List

ordered, bulleted, divided, relaxed, horizontal?: boolean.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Render ol when ordered otherwise ul, both ui.list; accept native li.item children. Docs demonstrate nested content/header/description markup without extra wrappers.

## Astro

```astro
---
import List from './src/components/List/List.astro';
---
<List ordered><li class="item">First step</li><li class="item">Second step<ul class="list"><li class="item">Nested step</li></ul></li></List>
```

## React

```tsx
import List from './src/components/List/List';

export default function Example() {
  return (<List ordered><li className="item">First step</li><li className="item">Second step<ul className="list"><li className="item">Nested step</li></ul></li></List>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/list` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check list/listitem semantics, nested lists, ordered numbering, and divided/horizontal styling.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.
