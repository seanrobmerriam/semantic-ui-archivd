# Icon

name: string; decorative?: boolean (default true); label?: string; size?: sm/md/lg; loading, disabled?: boolean.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Render i with icon font classes using iconVariants; no ui prefix. Decorative icons use aria-hidden; meaningful icons require label and role=img. Import icon.css font assets through the bundler.

## Astro

```astro
---
import Icon from './src/components/Icon/Icon.astro';
---
<Icon name="search" decorative={false} label="Search" />
```

## React

```tsx
import Icon from './src/components/Icon/Icon';

export default function Example() {
  return (<Icon name="search" decorative={false} label="Search" />);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/icon` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check emitted font assets load without 404, labelled/decorative accessibility, and reduced motion disables loading rotation.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.
