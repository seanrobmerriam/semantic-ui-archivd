# Divider

horizontal, hidden, fitted, inverted, section?: boolean.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Use hr.ui.divider for empty separators; use div.ui.horizontal.divider with role=separator for supplied content. Hidden decorative spacing is aria-hidden.

## Astro

```astro
---
import Divider from './src/components/Divider/Divider.astro';
---
<Divider horizontal>Or</Divider>
```

## React

```tsx
import Divider from './src/components/Divider/Divider';

export default function Example() {
  return (<Divider horizontal>Or</Divider>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/divider` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check empty divider semantics, horizontal labelled content, hidden decorative state, and React/Astro element parity.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.
