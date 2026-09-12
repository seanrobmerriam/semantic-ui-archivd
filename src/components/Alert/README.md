# Alert

variant?: info/success/warning/error (default info); title?: string.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Use Message markup and adapter mapping; four Alert files. Default role=alert for error/warning and role=status for info/success, with caller override. Title renders header. No dismissal state in first release.

## Astro

```astro
---
import Alert from './src/components/Alert/Alert.astro';
---
<Alert variant="error" title="Save failed">Try again.</Alert>
```

## React

```tsx
import Alert from './src/components/Alert/Alert';

export default function Example() {
  return (<Alert variant="error" title="Save failed">Try again.</Alert>);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/alert` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check role defaults and overrides, title/content order, and matching server-rendered markup; do not claim initial static alerts always announce.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.

Initial server-rendered live regions are not guaranteed to announce. Use updates to an existing live region for reliable dynamic announcements.
