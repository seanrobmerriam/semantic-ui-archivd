# Breadcrumb

items is an ordered array of {label, href?, current?, target?, rel?}; at most one current item. label defaults to Breadcrumb; divider defaults to /. Current items use aria-current=page and dividers are decorative. HTTP(S) target/rel defaults can be overridden per item.

No structured slots. Native nav attributes pass through. Links use ordinary Tab/Enter navigation.

## Astro

```astro
---
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb.astro';
---
<Breadcrumb items={[{label:"Home",href:"/"},{label:"Account",current:true}]} />
```

## React

```tsx
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';

export default function Example() {
  return (<Breadcrumb items={[{label:"Home",href:"/"},{label:"Account",current:true}]} />);
}
```

## Verification

Review both framework sections at `/component-checks/breadcrumb` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
