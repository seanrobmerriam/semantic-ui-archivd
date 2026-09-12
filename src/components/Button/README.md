# Button

variant: primary (default), secondary, outline, ghost, link, destructive; size: md (default), sm, lg; fullWidth, icon, loading, disabled default false. href selects an anchor, otherwise a native type=button. Native attributes and enabled events pass through. Loading blocks activation and sets aria-busy. Disabled anchors omit href and leave the tab order. External HTTP(S) links default to target=_blank and rel=noopener noreferrer; explicit values win.

Default slot / children. Native keyboard activation and visible focus; loading animation stops under reduced motion.

## Astro

```astro
---
import Button from '@/components/Button/Button.astro';
---
<Button variant="primary">Save</Button>
```

## React

```tsx
import Button from '@/components/Button/Button';

export default function Example() {
  return (<Button variant="primary">Save</Button>);
}
```

## Verification

Review both framework sections at `/component-checks/button` at desktop and 375px widths. Check native attributes, visible keyboard focus where interactive, and reduced motion where animated. Relevant behavioral regressions live in `tests/components/`; run `npm run test:components`. Run `npm run check` and `npm run build` for typing and bundling.
