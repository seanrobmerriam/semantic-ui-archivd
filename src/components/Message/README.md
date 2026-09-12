# Message

variant?: default/info/success/warning/error; compact, floating, attached?: boolean.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Use div.ui.message with optional header slot/prop > div.header and default content. No automatic alert role for static text. Caller may provide role/live attributes.

## Astro

```astro
---
import Message from './src/components/Message/Message.astro';
---
<Message variant="info">Your changes are saved locally.</Message>
```

## React

```tsx
import Message from './src/components/Message/Message';

export default function Example() {
  return (<Message variant="info">Your changes are saved locally.</Message>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/message` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check all status class mappings, empty-header omission, native live-region overrides, and readable content at narrow widths.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.

Structured content uses the `header` named slot in Astro and the same-named ReactNode prop in React. Both omit that region when absent.
