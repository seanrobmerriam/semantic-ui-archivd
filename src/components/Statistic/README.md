# Statistic

size?: sm/md/lg; color?: StatisticColor; horizontal, inverted?: boolean; value: string | number; label: string.

All boolean variants default to false unless stated above. Omitted sizes use the native default; `sm` and `lg` map to `small` and `large`. Native attributes pass through; use `class` in Astro and `className` in React. Custom options are consumed before rendering.

Render div.ui.statistic > div.value + div.label. Keep zero visible; native attributes label the group where needed.

## Astro

```astro
---
import Statistic from './src/components/Statistic/Statistic.astro';
---
<Statistic value={0} label="Open issues" />
```

## React

```tsx
import Statistic from './src/components/Statistic/Statistic';

export default function Example() {
  return (<Statistic value={0} label="Open issues" />);
}
```

Paths above assume an example at the repository root; adjust the relative path for your file. No client JavaScript is required for the Astro component. React supports native event callbacks; hydrate its island when using callbacks in Astro.

## Verification fixture

`/component-checks/statistic` contains separately labelled Astro and React sections, including the contract example and additional states. Check both at desktop and 375px widths. Check 0, large numbers, long labels, horizontal layout, and no accidental live-region announcements.

Static markup and variant checks belong in this fixture; no implementation-mirroring test is added.
